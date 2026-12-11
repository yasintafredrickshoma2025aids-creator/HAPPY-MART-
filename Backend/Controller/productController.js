import slugify from 'slugify'
import Product from '../Models/Product.js'
import Shop from '../Models/Shop.js'

const makeSlug = async (name, excludeId = null) => {
  let base = slugify(name, { lower: true, strict: true })
  let slug = `${base}-${Date.now()}`
  if (excludeId) {
    const existing = await Product.findOne({ slug, _id: { $ne: excludeId } })
    if (existing) slug = `${base}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
  }
  return slug
}

// POST /api/products
export const createProduct = async (req, res, next) => {
  try {
    const shop = await Shop.findOne({ owner: req.user._id })
    if (!shop) return res.status(400).json({ success: false, message: 'You must create a shop first.' })

    const { name, description, category, price, stock, condition, discountPercent } = req.body
    if (!name?.trim())     return res.status(400).json({ success: false, message: 'Product name is required.' })
    if (!category?.trim()) return res.status(400).json({ success: false, message: 'Category is required.' })
    if (price === undefined || price === '')
      return res.status(400).json({ success: false, message: 'Price is required.' })

    const numPrice = Number(price)
    if (isNaN(numPrice) || numPrice < 0)
      return res.status(400).json({ success: false, message: 'Price must be a non-negative number.' })

    const numStock = Number(stock) || 0
    const slug     = await makeSlug(name)

    const images = (req.files || []).map((f) => ({
      url:      f.path,
      publicId: f.filename || '',
    }))

    const product = await Product.create({
      seller:          req.user._id,
      shop:            shop._id,
      name:            name.trim(),
      slug,
      description:     description?.trim() || '',
      category:        category.trim(),
      price:           numPrice,
      stock:           numStock,
      condition:       condition || 'new',
      discountPercent: Number(discountPercent) || 0,
      images,
      isPublished:     true,
    })

    return res.status(201).json({ success: true, message: 'Product published.', data: { product } })
  } catch (err) {
    return next(err)
  }
}

// GET /api/products  (public)
export const getProducts = async (req, res, next) => {
  try {
    const { search, category, minPrice, maxPrice, sort, page = 1, limit = 20 } = req.query

    const filter = { isPublished: true }
    if (category) filter.category = category
    if (search)   filter.$text = { $search: search }
    if (minPrice || maxPrice) {
      filter.price = {}
      if (minPrice) filter.price.$gte = Number(minPrice)
      if (maxPrice) filter.price.$lte = Number(maxPrice)
    }

    const sortMap = {
      newest:      { createdAt: -1 },
      oldest:      { createdAt: 1 },
      price_asc:   { price: 1 },
      price_desc:  { price: -1 },
      popular:     { soldCount: -1 },
    }
    const sortOption = sortMap[sort] || { createdAt: -1 }

    const skip  = (Number(page) - 1) * Number(limit)
    const total = await Product.countDocuments(filter)
    const products = await Product.find(filter)
      .populate('shop', 'name slug')
      .populate('seller', 'name')
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit))
      .lean()

    return res.json({
      success: true,
      data: {
        products,
        pagination: { total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit)) },
      },
    })
  } catch (err) {
    return next(err)
  }
}

// GET /api/products/:id  (public)
export const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, isPublished: true })
      .populate('shop', 'name slug logoUrl address city')
      .populate('seller', 'name')
      .lean()
    if (!product) return res.status(404).json({ success: false, message: 'Product not found.' })

    // Related products (same category, different product)
    const related = await Product.find({
      category: product.category,
      _id: { $ne: product._id },
      isPublished: true,
    })
      .limit(6)
      .populate('shop', 'name slug')
      .lean()

    return res.json({ success: true, data: { product, related } })
  } catch (err) {
    return next(err)
  }
}

// GET /api/products/seller/my  (seller)
export const getMyProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ seller: req.user._id })
      .sort({ createdAt: -1 })
      .lean()
    return res.json({ success: true, data: { products } })
  } catch (err) {
    return next(err)
  }
}

// PUT /api/products/:id  (seller)
export const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, seller: req.user._id })
    if (!product) return res.status(404).json({ success: false, message: 'Product not found.' })

    const { name, description, category, price, stock, condition, discountPercent, isPublished } = req.body
    if (name?.trim())    { product.name = name.trim(); product.slug = await makeSlug(name, product._id) }
    if (description !== undefined) product.description = description.trim()
    if (category?.trim())   product.category   = category.trim()
    if (price !== undefined) {
      const p = Number(price)
      if (!isNaN(p) && p >= 0) product.price = p
    }
    if (stock !== undefined)           product.stock           = Math.max(0, Number(stock))
    if (condition)                     product.condition        = condition
    if (discountPercent !== undefined) product.discountPercent  = Number(discountPercent) || 0
    if (isPublished !== undefined)     product.isPublished      = Boolean(isPublished)

    // Add new images if uploaded
    if (req.files?.length) {
      const newImages = req.files.map((f) => ({ url: f.path, publicId: f.filename || '' }))
      product.images.push(...newImages)
    }

    await product.save()
    return res.json({ success: true, message: 'Product updated.', data: { product } })
  } catch (err) {
    return next(err)
  }
}

// DELETE /api/products/:id  (seller)
export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findOneAndDelete({ _id: req.params.id, seller: req.user._id })
    if (!product) return res.status(404).json({ success: false, message: 'Product not found.' })
    return res.json({ success: true, message: 'Product deleted.' })
  } catch (err) {
    return next(err)
  }
}
