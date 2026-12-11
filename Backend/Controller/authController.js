import jwt from 'jsonwebtoken'
import User from '../Models/User.js'

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  })

const safeUser = (u) => ({
  _id:       u._id,
  name:      u.name,
  email:     u.email,
  phone:     u.phone || '',
  role:      u.role,
  avatar:    u.avatar || '',
  createdAt: u.createdAt,
})

// POST /api/auth/register
export const register = async (req, res, next) => {
  try {
    const { name, email, password, phone, role } = req.body

    if (!name?.trim())         return res.status(400).json({ success: false, message: 'Name is required.' })
    if (!email?.trim())        return res.status(400).json({ success: false, message: 'Email is required.' })
    if (!password || password.length < 8)
      return res.status(400).json({ success: false, message: 'Password must be at least 8 characters.' })
    if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/\d/.test(password))
      return res.status(400).json({ success: false, message: 'Password must include uppercase, lowercase and a number.' })

    const normalizedEmail = email.trim().toLowerCase()
    if (await User.findOne({ email: normalizedEmail }))
      return res.status(409).json({ success: false, message: 'An account with this email already exists.' })

    const allowedRoles = ['customer', 'seller']
    const userRole = allowedRoles.includes(role) ? role : 'customer'

    const user = await User.create({
      name:  name.trim(),
      email: normalizedEmail,
      password,
      phone: phone?.trim() || '',
      role:  userRole,
    })

    return res.status(201).json({
      success: true,
      message: 'Registration successful.',
      data: { token: signToken(user._id), user: safeUser(user) },
    })
  } catch (err) {
    return next(err)
  }
}

// POST /api/auth/login
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body
    if (!email?.trim() || !password)
      return res.status(400).json({ success: false, message: 'Email and password are required.' })

    const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password')
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ success: false, message: 'Invalid email or password.' })

    if (!user.isActive)
      return res.status(403).json({ success: false, message: 'Your account has been deactivated.' })

    return res.status(200).json({
      success: true,
      message: 'Login successful.',
      data: { token: signToken(user._id), user: safeUser(user) },
    })
  } catch (err) {
    return next(err)
  }
}

// GET /api/auth/me
export const getMe = (req, res) =>
  res.json({ success: true, data: { user: safeUser(req.user) } })

// PATCH /api/auth/profile
export const updateProfile = async (req, res, next) => {
  try {
    const { name, phone } = req.body
    const updates = {}
    if (name?.trim())  updates.name  = name.trim()
    if (phone?.trim()) updates.phone = phone.trim()

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true })
    return res.json({ success: true, message: 'Profile updated.', data: { user: safeUser(user) } })
  } catch (err) {
    return next(err)
  }
}

// PATCH /api/auth/change-password
export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body
    const user = await User.findById(req.user._id).select('+password')

    if (!(await user.comparePassword(currentPassword)))
      return res.status(401).json({ success: false, message: 'Current password is incorrect.' })

    if (!newPassword || newPassword.length < 8)
      return res.status(400).json({ success: false, message: 'New password must be at least 8 characters.' })

    user.password = newPassword
    await user.save()
    return res.json({ success: true, message: 'Password changed successfully.' })
  } catch (err) {
    return next(err)
  }
}
