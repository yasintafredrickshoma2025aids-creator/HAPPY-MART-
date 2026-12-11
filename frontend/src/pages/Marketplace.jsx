import { useState, useEffect, useCallback } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { productApi } from '../services/api.js'
import { PRODUCT_CATEGORIES } from '../utils/tanzania.js'
import ProductCard from '../components/ProductCard.jsx'
import { useCart } from '../context/CartContext.jsx'
import './Marketplace.css'

export default function Marketplace() {
  const [searchParams, setSearchParams] = useSearchParams()
  const search   = searchParams.get('search')   || ''
  const category = searchParams.get('category') || ''
  const sort     = searchParams.get('sort')     || 'newest'

  const [products,   setProducts]   = useState([])
  const [pagination, setPagination] = useState({ total:0, page:1, pages:1 })
  const [loading,    setLoading]    = useState(true)
  const [error,      setError]      = useState('')
  const { addItem } = useCart()

  const fetchProducts = useCallback(() => {
    setLoading(true)
    setError('')
    const params = { sort }
    if (search)   params.search   = search
    if (category) params.category = category

    productApi.getAll(params)
      .then(({ products, pagination }) => {
        setProducts(products || [])
        setPagination(pagination || { total:0, page:1, pages:1 })
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [search, category, sort])

  useEffect(() => { fetchProducts() }, [fetchProducts])

  const handleCategory = (cat) => {
    const next = { sort }
    if (cat) next.category = cat
    if (search) next.search = search
    setSearchParams(next)
  }

  const handleSort = (e) => {
    const next = {}
    if (category) next.category = category
    if (search)   next.search   = search
    next.sort = e.target.value
    setSearchParams(next)
  }

  const handleAddToCart = (product) => {
    addItem({
      productId: product._id,
      name:      product.name,
      price:     product.price,
      imageUrl:  product.images?.[0]?.url || '',
      shopId:    product.shop?._id || '',
      shopName:  product.shop?.name || '',
    })
  }

  return (
    <div className="hm-marketplace hm-page">
      <div className="hm-container">
        <div className="hm-page-heading">
          <h1>{search ? `Results for "${search}"` : category || 'All Products'}</h1>
          <p>
            {pagination.total} product{pagination.total !== 1 ? 's' : ''} found
            {(search || category) && (
              <> · <Link to="/marketplace" className="hm-auth-link">Clear filters</Link></>
            )}
          </p>
        </div>

        <div className="hm-marketplace__layout">
          {/* Sidebar */}
          <aside className="hm-marketplace__sidebar">
            <h3>Categories</h3>
            <ul className="hm-marketplace__cats">
              <li>
                <button className={`hm-marketplace__cat-btn${!category ? ' active' : ''}`}
                  onClick={() => handleCategory('')}>All Products</button>
              </li>
              {PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat}>
                  <button className={`hm-marketplace__cat-btn${category === cat ? ' active' : ''}`}
                    onClick={() => handleCategory(cat)}>{cat}</button>
                </li>
              ))}
            </ul>
          </aside>

          {/* Main */}
          <main className="hm-marketplace__main">
            {/* Sort bar */}
            <div className="hm-marketplace__toolbar">
              <span className="hm-marketplace__count">
                {loading ? 'Loading…' : `${pagination.total} products`}
              </span>
              <select className="hm-select" value={sort} onChange={handleSort}
                style={{ width:'auto', minHeight:36, padding:'6px 12px', fontSize:13 }}>
                <option value="newest">Newest first</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>

            {error && <div className="hm-alert hm-alert-error" style={{ marginBottom:16 }}>{error}</div>}

            {loading ? (
              <div className="hm-loading-center"><div className="hm-spinner" /></div>
            ) : products.length === 0 ? (
              <div className="hm-empty">
                <span className="hm-empty__icon">🛍️</span>
                <p className="hm-empty__title">No products found</p>
                <p className="hm-empty__desc">
                  {search || category
                    ? 'Try a different search or category.'
                    : 'Be the first seller to add products.'}
                </p>
                <Link className="hm-btn hm-btn-primary" to="/register?role=seller">Become a Seller</Link>
              </div>
            ) : (
              <div className="hm-marketplace__grid">
                {products.map((p) => (
                  <ProductCard key={p._id} product={p} onAddToCart={handleAddToCart} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
