import { setServers } from 'node:dns'
// Override DNS before any network activity.
// Render and similar cloud platforms resolve mongodb+srv fine, so this only
// activates when MONGO_URL_DIRECT is set (see Config/db.js).
setServers(['8.8.8.8', '1.1.1.1'])

import 'dotenv/config'
import express    from 'express'
import cors       from 'cors'
import helmet     from 'helmet'
import morgan     from 'morgan'
import mongoose   from 'mongoose'

import connectDB     from './Config/db.js'
import authRoutes    from './Routes/authRoutes.js'
import shopRoutes    from './Routes/shopRoutes.js'
import productRoutes from './Routes/productRoutes.js'
import orderRoutes   from './Routes/orderRoutes.js'
import adminRoutes   from './Routes/adminRoutes.js'
import errorHandler  from './middleware/error.js'

/* ─────────────────────────────────────────────
   CORS origin list
   On Render, CLIENT_ORIGIN must be set to the
   Vercel deployment URL, e.g.:
     https://happymart.vercel.app
   Multiple origins are comma-separated:
     https://happymart.vercel.app,https://www.happymart.co.tz
   ───────────────────────────────────────────── */
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean)

const app  = express()
const PORT = Number(process.env.PORT) || 5000

/* ── Security & utility middleware ── */
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' }, // allow Cloudinary image CDN
  })
)

app.use(
  cors({
    origin(origin, cb) {
      // Allow requests with no origin (mobile apps, curl, Postman)
      if (!origin) return cb(null, true)
      if (allowedOrigins.includes(origin)) return cb(null, true)
      return cb(new Error(`CORS: origin ${origin} is not allowed`))
    },
    methods:      ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials:  true,
  })
)

app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'))
app.use(express.json({ limit: '10kb' }))
app.use(express.urlencoded({ extended: true, limit: '10kb' }))

/* ── Health check (no auth, no DB dependency) ── */
app.get('/', (_req, res) =>
  res.json({ success: true, message: 'HappyMart API is running.', version: '1.0.0' })
)

app.get('/api/health', (_req, res) => {
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting']
  const dbState = states[mongoose.connection.readyState] || 'unknown'
  const ok = mongoose.connection.readyState === 1
  return res.status(ok ? 200 : 503).json({
    success:    ok,
    server:    'running',
    database:   dbState,
    env:        process.env.NODE_ENV || 'development',
    timestamp:  new Date().toISOString(),
  })
})

/* ── Database guard – only for data routes ── */
const requireDB = (_req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: 'Service temporarily unavailable. Please try again in a moment.',
    })
  }
  return next()
}

app.use(
  ['/api/auth', '/api/shops', '/api/products', '/api/orders', '/api/admin'],
  requireDB
)

/* ── API routes ── */
app.use('/api/auth',     authRoutes)
app.use('/api/shops',    shopRoutes)
app.use('/api/products', productRoutes)
app.use('/api/orders',   orderRoutes)
app.use('/api/admin',    adminRoutes)

/* ── 404 ── */
app.use((_req, res) =>
  res.status(404).json({ success: false, message: 'Route not found.' })
)

/* ── Global error handler (must be last) ── */
app.use(errorHandler)

/* ── Startup ── */
const start = async () => {
  const server = app.listen(PORT, '0.0.0.0')

  await new Promise((resolve, reject) => {
    server.once('listening', resolve)
    server.once('error',     reject)
  })

  console.log(`\n🚀  HappyMart API  →  http://localhost:${PORT}`)
  console.log(`    Environment  : ${process.env.NODE_ENV || 'development'}`)
  console.log(`    Allowed CORS : ${allowedOrigins.join(', ')}`)

  try {
    await connectDB()
  } catch (err) {
    console.error(`\n⚠️  MongoDB connection failed: ${err.message}`)
    console.error('   API server is still running.')
    console.error('   Data routes will return 503 until the database reconnects.')
  }
}

start().catch((err) => {
  console.error('Fatal startup error:', err.message)
  process.exit(1)
})
