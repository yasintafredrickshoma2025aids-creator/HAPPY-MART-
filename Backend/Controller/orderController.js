import mongoose from 'mongoose'
import Order from '../Models/Order.js'
import Product from '../Models/Product.js'

// POST /api/orders
export const createOrder = async (req, res, next) => {
  const session = await mongoose.startSession()
  session.startTransaction()
  try {
    const { items, delivery, customerNote } = req.body
    if (!items?.length) {
      await session.abortTransaction()
      return res.status(400).json({ success: false, message: 'Order must contain at least one item.' })
    }

    let total = 0
    const orderItems = []

    for (const item of items) {
      const product = await Product.findById(item.productId).session(session)
      if (!product || !product.isPublished) {
        await session.abortTransaction()
        return res.status(400).json({ success: false, message: `Product "${item.productId}" is unavailable.` })
      }
      if (product.stock < item.quantity) {
        await session.abortTransaction()
        return res.status(400).json({
          success: false,
          message: `Only ${product.stock} units of "${product.name}" are available.`,
        })
      }

      const subtotal = product.price * item.quantity
      total += subtotal
      orderItems.push({
        product:  product._id,
        seller:   product.seller,
        shop:     product.shop,
        name:     product.name,
        imageUrl: product.images[0]?.url || '',
        price:    product.price,          // locked-in price
        quantity: item.quantity,
        subtotal,
      })

      // Deduct stock
      product.stock    -= item.quantity
      product.soldCount = (product.soldCount || 0) + item.quantity
      await product.save({ session })
    }

    const [order] = await Order.create(
      [
        {
          customer:     req.user._id,
          items:        orderItems,
          delivery:     delivery || {},
          total,
          customerNote: customerNote || '',
          statusHistory: [{ status: 'pending', note: 'Order placed' }],
        },
      ],
      { session }
    )

    await session.commitTransaction()
    return res.status(201).json({ success: true, message: 'Order placed.', data: { order } })
  } catch (err) {
    await session.abortTransaction()
    return next(err)
  } finally {
    session.endSession()
  }
}

// GET /api/orders/my  (customer)
export const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ customer: req.user._id })
      .sort({ createdAt: -1 })
      .lean()
    return res.json({ success: true, data: { orders } })
  } catch (err) {
    return next(err)
  }
}

// GET /api/orders/:id  (customer who placed it OR seller involved)
export const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('customer', 'name email phone')
      .lean()
    if (!order) return res.status(404).json({ success: false, message: 'Order not found.' })

    const isCustomer = order.customer._id.toString() === req.user._id.toString()
    const isSeller   = order.items.some((i) => i.seller.toString() === req.user._id.toString())
    const isAdmin    = req.user.role === 'admin'

    if (!isCustomer && !isSeller && !isAdmin) {
      return res.status(403).json({ success: false, message: 'Access denied.' })
    }
    return res.json({ success: true, data: { order } })
  } catch (err) {
    return next(err)
  }
}

// GET /api/orders/seller  (seller – only their items)
export const getSellerOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ 'items.seller': req.user._id })
      .populate('customer', 'name email phone')
      .sort({ createdAt: -1 })
      .lean()
    return res.json({ success: true, data: { orders } })
  } catch (err) {
    return next(err)
  }
}

// PATCH /api/orders/:id/status
export const updateOrderStatus = async (req, res, next) => {
  try {
    const { status, note } = req.body
    const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']
    if (!validStatuses.includes(status))
      return res.status(400).json({ success: false, message: 'Invalid status.' })

    const order = await Order.findById(req.params.id)
    if (!order) return res.status(404).json({ success: false, message: 'Order not found.' })

    const isAdmin  = req.user.role === 'admin'
    const isSeller = order.items.some((i) => i.seller.toString() === req.user._id.toString())
    if (!isAdmin && !isSeller)
      return res.status(403).json({ success: false, message: 'Access denied.' })

    order.status = status
    order.statusHistory.push({ status, note: note || '' })
    await order.save()
    return res.json({ success: true, message: 'Order status updated.', data: { order } })
  } catch (err) {
    return next(err)
  }
}

// GET /api/admin/orders  (admin)
export const getAllOrders = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, status } = req.query
    const filter = status ? { status } : {}
    const total  = await Order.countDocuments(filter)
    const orders = await Order.find(filter)
      .populate('customer', 'name email')
      .sort({ createdAt: -1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit))
      .lean()
    return res.json({ success: true, data: { orders, total } })
  } catch (err) {
    return next(err)
  }
}
