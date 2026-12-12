import mongoose from 'mongoose'

const connectDB = async () => {
  // MONGO_URL_DIRECT bypasses the mongodb+srv SRV DNS lookup.
  // Set it only on networks where UDP port 53 to external resolvers is blocked.
  // On Render (and most cloud platforms) leave MONGO_URL_DIRECT unset and use
  // the standard MONGO_URL (mongodb+srv://…) which Render resolves normally.
  const uri  = process.env.MONGO_URL_DIRECT || process.env.MONGO_URL
  const mode = process.env.MONGO_URL_DIRECT ? 'direct (no SRV)' : 'SRV'

  if (!uri) throw new Error('Neither MONGO_URL_DIRECT nor MONGO_URL is set.')

  console.log(`   Connecting to MongoDB via ${mode} …`)

  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 15000,
    connectTimeoutMS:         15000,
  })

  console.log(`✅  MongoDB connected: ${mongoose.connection.host}`)
}

export default connectDB
