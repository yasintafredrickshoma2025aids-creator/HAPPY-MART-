import mongoose from 'mongoose'

const connectDB = async () => {
  // Prefer MONGO_URL_DIRECT when set – it bypasses the SRV DNS lookup
  // that fails when UDP port 53 is blocked (e.g. on some corporate or
  // cloud networks).  MONGO_URL (mongodb+srv://) still works on normal
  // home / laptop internet and is kept as the fallback.
  const uri = process.env.MONGO_URL_DIRECT || process.env.MONGO_URL

  if (!uri) throw new Error('Neither MONGO_URL_DIRECT nor MONGO_URL is set in .env')

  const mode = process.env.MONGO_URL_DIRECT ? 'direct (no SRV)' : 'SRV'
  console.log(`   Connecting to MongoDB via ${mode} …`)

  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 10000,  // fail fast – 10 s instead of 30 s default
    connectTimeoutMS:         10000,
  })

  console.log(`✅  MongoDB connected: ${mongoose.connection.host}`)
}

export default connectDB
