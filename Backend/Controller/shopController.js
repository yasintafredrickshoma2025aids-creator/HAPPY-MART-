import slugify from 'slugify'
import Shop from '../Models/Shop.js'
import Product from '../Models/Product.js'

const makeSlug = async (name, excludeId = null) => {
  let base = slugify(name, { lower: true, strict: true })
  let slug = base
  let counter = 1
  while (true) {
    const query = { slug }
    if (excludeId) query._id = { $ne: excludeId }
    const existing = await Shop.findOne(query)
    if (!existing) return slug
    slug = `${base}-${counter++}`
  }
}

// POST /api/shops
export const createShop = async (req, res, next) => {
  try {
    if (await Shop.findOne({ owner: req.user._id }))
      return res.status(409).json({ success: false, message: 'You already have a shop.' })

    const { name, description, phone, address, city, region } = req.body
    if (!name?.trim())
      return res.status(400).json({ success: false, message: 'Shop name is required.' })

    const slug = await makeSlug(name)

    const logoUrl  = req.files?.logo?.[0]?.path  || ''
    const coverUrl = req.files?.cover?.[0]?.path || ''

    const shop = await Shop.create({
      owner: req.user._id,
      name:  name.trim(),
      slug,
      description: description?.trim() || '',
      phone:       phone?.trim() || '',
      address:     address?.trim() || '',
      city:        city?.trim() || 'Dar es Salaam',
      region:      region?.trim() || 'Dar es Salaam',
      logoUrl,
      coverUrl,
    })

    return res.status(201).json({ success: true, message: 'Shop created.', data: { shop } })
  } catch (err) {
    return next(err)
  }
}

// GET /api/shops  (public)
export const getAllShops = async (req, res, next) => {
  try {
    const shops = await Shop.find({ isActive: true })
      .populate('owner', 'name email')
      .sort({ createdAt: -1 })
      .lean()

    // attach product counts
    const counts = await Product.aggregate([
      { $match: { isPublished: true } },
      { $group: { _id: '$shop', count: { $sum: 1 } } },
    ])
    const countMap = Object.fromEntries(counts.map((c) => [c._id.toString(), c.count]))
    const result = shops.map((s) => ({ ...s, totalProducts: countMap[s._id.toString()] || 0 }))

    return res.json({ success: true, data: { shops: result } })
  } catch (err) {
    return next(err)
  }
}

// GET /api/shops/my  (seller)
export const getMyShop = async (req, res, next) => {
  try {
    const shop = await Shop.findOne({ owner: req.user._id }).lean()
    return res.json({ success: true, data: { shop: shop || null } })
  } catch (err) {
    return next(err)
  }
}

// GET /api/shops/:slug  (public)
export const getShopBySlug = async (req, res, next) => {
  try {
    const shop = await Shop.findOne({ slug: req.params.slug, isActive: true })
      .populate('owner', 'name')
      .lean()
    if (!shop) return res.status(404).json({ success: false, message: 'Shop not found.' })

    const products = await Product.find({ shop: shop._id, isPublished: true })
      .sort({ createdAt: -1 })
      .lean()

    return res.json({ success: true, data: { shop: { ...shop, totalProducts: products.length }, products } })
  } catch (err) {
    return next(err)
  }
}

// PUT /api/shops/:id  (seller - own shop)
export const updateShop = async (req, res, next) => {
  try {
    const shop = await Shop.findOne({ _id: req.params.id, owner: req.user._id })
    if (!shop) return res.status(404).json({ success: false, message: 'Shop not found.' })

    const { name, description, phone, address, city, region } = req.body
    if (name?.trim()) {
      shop.name = name.trim()
      shop.slug = await makeSlug(name, shop._id)
    }
    if (description !== undefined) shop.description = description.trim()
    if (phone !== undefined)       shop.phone       = phone.trim()
    if (address !== undefined)     shop.address     = address.trim()
    if (city !== undefined)        shop.city        = city.trim()
    if (region !== undefined)      shop.region      = region.trim()
    if (req.files?.logo?.[0]?.path)  shop.logoUrl  = req.files.logo[0].path
    if (req.files?.cover?.[0]?.path) shop.coverUrl = req.files.cover[0].path

    await shop.save()
    return res.json({ success: true, message: 'Shop updated.', data: { shop } })
  } catch (err) {
    return next(err)
  }
}
