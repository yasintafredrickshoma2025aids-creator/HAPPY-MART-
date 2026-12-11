import { setServers } from 'node:dns'
setServers(['8.8.8.8', '1.1.1.1'])   // force Google + Cloudflare DNS before any SRV lookup

import 'dotenv/config'
import express from 'express'
import cors    from 'cors'
import helmet  from 'helmet'
import morgan  from 'morgan'
import mongoose from 'mongoose'

import connectDB     from './Config/db.js'
import authRoutes    from './Routes/authRoutes.js'
import shopRoutes    from './Routes/shopRoutes.js'
import productRoutes from './Routes/productRoutes.js'
import orderRoutes   from './Routes/orderRoutes.js'
import adminRoutes   from './Routes/adminRoutes.js'
import errorHandler  from './middleware/error.js'

const app  = express()
const PORT = Number(process.env.PORT) || 5000

/* ── Security & utility middleware ── */
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },  // allow Cloudinary images
}))
app.use(cors({
  origin:      process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  methods:     ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}))
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'))
app.use(express.json({ limit: '10kb' }))
app.use(express.urlencoded({ extended: true, limit: '10kb' }))

/* ── Health check ── */
app.get('/', (_req, res) => res.json({ success: true, message: 'HappyMart API is running.' }))
app.get('/api/health', (_req, res) => {
  const dbState = ['disconnected', 'connected', 'connecting', 'disconnecting'][mongoose.connection.readyState] || 'unknown'
  res.json({ success: true, server: 'running', database: dbState })
})

/* ── Database guard – applied only to data routes ── */
const requireDB = (_req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ success: false, message: 'Database unavailable. Please try again shortly.' })
  }
  return next()
}
app.use(['/api/auth', '/api/shops', '/api/products', '/api/orders', '/api/admin'], requireDB)

/* ── API routes ── */
app.use('/api/auth',     authRoutes)
app.use('/api/shops',    shopRoutes)
app.use('/api/products', productRoutes)
app.use('/api/orders',   orderRoutes)
app.use('/api/admin',    adminRoutes)

/* ── 404 ── */
app.use((_req, res) => res.status(404).json({ success: false, message: 'Route not found.' }))

/* ── Global error handler (must be last) ── */
app.use(errorHandler)

/* ── Start ── */
const start = async () => {
  const server = app.listen(PORT, '0.0.0.0')
  await new Promise((resolve, reject) => {
    server.once('listening', resolve)
    server.once('error', reject)
  })
  console.log(`\n🚀  HappyMart API  →  http://localhost:${PORT}`)

  try {
    await connectDB()
  } catch (err) {
    console.error(`⚠️  MongoDB connection failed: ${err.message}`)
    console.error('   Server is still running – database-dependent routes will return 503.')
  }
}

start().catch((err) => {
  console.error('Fatal startup error:', err.message)
  process.exit(1)
})
