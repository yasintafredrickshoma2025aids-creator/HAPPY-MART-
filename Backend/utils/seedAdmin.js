/**
 * Run once to create the admin account:
 *   node Backend/utils/seedAdmin.js
 *
 * Set ADMIN_EMAIL and ADMIN_PASSWORD in Backend/.env before running.
 */
import 'dotenv/config'
import mongoose from 'mongoose'
import User from '../Models/User.js'

const ADMIN_NAME     = process.env.ADMIN_NAME     || 'HappyMart Admin'
const ADMIN_EMAIL    = process.env.ADMIN_EMAIL    || 'admin@happymart.co.tz'
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@1234'

await mongoose.connect(process.env.MONGO_URL)
console.log('Connected to MongoDB.')

const existing = await User.findOne({ email: ADMIN_EMAIL })
if (existing) {
  console.log(`Admin already exists: ${existing.email}`)
} else {
  await User.create({ name: ADMIN_NAME, email: ADMIN_EMAIL, password: ADMIN_PASSWORD, role: 'admin' })
  console.log(`✅ Admin created: ${ADMIN_EMAIL}  password: ${ADMIN_PASSWORD}`)
}

await mongoose.disconnect()
process.exit(0)
