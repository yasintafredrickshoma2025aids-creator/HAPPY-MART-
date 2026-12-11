import User from '../Models/User.js'
import Shop from '../Models/Shop.js'
import Product from '../Models/Product.js'
import Order from '../Models/Order.js'

// GET /api/admin/dashboard
export const getDashboard = async (_req, res, next) => {
  try {
    const [totalUsers, totalSellers, totalCustomers, totalShops, totalProducts, totalOrders] =
      await Promise.all([
        User.countDocuments(),
        User.countDocuments({ role: 'seller' }),
        User.countDocuments({ role: 'customer' }),
        Shop.countDocuments(),
        Product.countDocuments(),
        Order.countDocuments(),
      ])

    const revenueAgg = await Order.aggregate([
      { $match: { status: 'delivered' } },
      { $group: { _id: null, total: { $sum: '$total' } } },
    ])
    const totalRevenue = revenueAgg[0]?.total || 0

    const recentOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .populate('customer', 'name email')
      .lean()

    return res.json({
      success: true,
      data: {
        stats: { totalUsers, totalSellers, totalCustomers, totalShops, totalProducts, totalOrders, totalRevenue },
        recentOrders,
      },
    })
  } catch (err) {
    return next(err)
  }
}

// GET /api/admin/users
export const getUsers = async (req, res, next) => {
  try {
    const { role, page = 1, limit = 20 } = req.query
    const filter = role ? { role } : {}
    const total  = await User.countDocuments(filter)
    const users  = await User.find(filter)
      .sort({ createdAt: -1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit))
      .lean()
    return res.json({ success: true, data: { users, total } })
  } catch (err) {
    return next(err)
  }
}

// PATCH /api/admin/users/:id/toggle
export const toggleUserStatus = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)
    if (!user) return res.status(404).json({ success: false, message: 'User not found.' })
    if (user.role === 'admin') return res.status(403).json({ success: false, message: 'Cannot modify admin accounts.' })
    user.isActive = !user.isActive
    await user.save()
    return res.json({ success: true, message: `User ${user.isActive ? 'activated' : 'deactivated'}.`, data: { user } })
  } catch (err) {
    return next(err)
  }
}
