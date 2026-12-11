import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { productApi } from '../services/api.js'
import { formatTZS } from '../utils/currency.js'
import { useCart } from '../context/CartContext.jsx'
import ProductCard from '../components/ProductCard.jsx'
import './ProductPage.css'

export default function ProductPage() {
  const { id } = useParams()
  const { addItem } = useCart()
  const [product,  setProduct]  = useState(null)
  const [related,  setRelated]  = useState([])
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState('')
  const [mainImg,  setMainImg]  = useState(0)
  const [qty,      setQty]      = useState(1)
  const [added,    setAdded]    = useState(false)
  const [copied,   setCopied]   = useState(false)

  useEffect(() => {
    setLoading(true)
    setError('')
    productApi.getById(id)
      .then(({ product, related }) => {
        setProduct(product)
        setRelated(related || [])
        setMainImg(0)
        setQty(1)
        setAdded(false)
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  const handleAddToCart = () => {
    addItem({
      productId: product._id,
      name:      product.name,
      price:     product.price,
      imageUrl:  product.images?.[0]?.url || '',
      shopId:    product.shop?._id || '',
      shopName:  product.shop?.name || '',
      quantity:  qty,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const pageUrl  = window.location.href
  const shareMsg = product ? `Check out ${product.name} on HappyMart for ${formatTZS(product.price)}! ${pageUrl}` : ''

  const shareWhatsApp = () =>
    window.open(`https://wa.me/?text=${encodeURIComponent(shareMsg)}`, '_blank')

  const shareFacebook = () =>
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`, '_blank')

  const copyLink = () => {
    navigator.clipboard.writeText(pageUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) return <div className="hm-loading-center" style={{ minHeight:400 }}><div className="hm-spinner" /></div>
  if (error)   return (
    <div className="hm-product-page hm-page">
      <div className="hm-container">
        <div className="hm-alert hm-alert-error">{error}</div>
        <Link className="hm-btn hm-btn-ghost" to="/marketplace" style={{ marginTop:16 }}>← Back to marketplace</Link>
      </div>
    </div>
  )
  if (!product) return null

  const discountedPrice = product.discountPercent > 0
    ? product.price * (1 - product.discountPercent / 100)
    : null

  return (
    <div className="hm-product-page hm-page">
      <div className="hm-container">
        <Link to="/marketplace" className="hm-product-page__back">← Back to marketplace</Link>

        <div className="hm-product-page__layout">
          {/* Images */}
          <div className="hm-product-page__images">
            <div className="hm-product-page__main-img">
              {product.images?.length > 0 ? (
                <img src={product.images[mainImg]?.url} alt={product.name} />
              ) : (
                <div className="hm-product-page__no-img">📦</div>
              )}
            </div>
            {product.images?.length > 1 && (
              <div className="hm-product-page__thumbs">
                {product.images.map((img, i) => (
                  <img key={i} src={img.url} alt="" className={i === mainImg ? 'active' : ''}
                    onClick={() => setMainImg(i)} />
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="hm-product-page__details">
            <span className="hm-badge hm-badge-orange">{product.category}</span>
            <h1>{product.name}</h1>

            {/* Price */}
            <div className="hm-product-page__price-row">
              {discountedPrice ? (
                <>
                  <span className="hm-product-page__price">{formatTZS(discountedPrice)}</span>
                  <span className="hm-product-page__original">{formatTZS(product.price)}</span>
                  <span className="hm-badge hm-badge-red">-{product.discountPercent}%</span>
                </>
              ) : (
                <span className="hm-product-page__price">{formatTZS(product.price)}</span>
              )}
            </div>

            {/* Stock */}
            <p className="hm-product-page__stock">
              {product.stock > 0
                ? <><span style={{ color:'var(--hm-success)' }}>✓ In stock</span> ({product.stock} available)</>
                : <span style={{ color:'var(--hm-error)' }}>Out of stock</span>}
            </p>

            {/* Condition */}
            <p style={{ fontSize:13, color:'var(--hm-text-muted)', marginBottom:12 }}>
              Condition: <strong>{product.condition}</strong>
            </p>

            {/* Quantity + Add to cart */}
            {product.stock > 0 && (
              <div className="hm-product-page__cart-row">
                <div className="hm-product-page__qty">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                  <span>{qty}</span>
                  <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))}>+</button>
                </div>
                <button className="hm-btn hm-btn-primary" onClick={handleAddToCart}
                  style={{ flex:1, minHeight:46 }}>
                  {added ? '✓ Added to cart!' : 'Add to Cart'}
                </button>
              </div>
            )}

            {/* Shop */}
            {product.shop && (
              <div className="hm-product-page__shop">
                <span>🏪</span>
                <div>
                  <p style={{ fontWeight:600 }}>{product.shop.name}</p>
                  {product.shop.city && <p style={{ fontSize:12, color:'var(--hm-text-muted)' }}>📍 {product.shop.city}</p>}
                </div>
                <Link className="hm-btn hm-btn-ghost hm-btn-sm" to={`/shop/${product.shop.slug}`}>
                  Visit shop
                </Link>
              </div>
            )}

            {/* Share */}
            <div className="hm-product-page__share">
              <p style={{ fontWeight:600, fontSize:13 }}>Share this product:</p>
              <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                <button className="hm-btn hm-btn-ghost hm-btn-sm" onClick={shareWhatsApp}>
                  📱 WhatsApp
                </button>
                <button className="hm-btn hm-btn-ghost hm-btn-sm" onClick={shareFacebook}>
                  📘 Facebook
                </button>
                <button className="hm-btn hm-btn-ghost hm-btn-sm" onClick={copyLink}>
                  {copied ? '✓ Copied!' : '🔗 Copy link'}
                </button>
              </div>
              <p style={{ fontSize:11, color:'var(--hm-text-muted)', marginTop:4 }}>
                For Instagram: use Copy link, then paste in your bio or story.
              </p>
            </div>
          </div>
        </div>

        {/* Description */}
        {product.description && (
          <div className="hm-product-page__desc">
            <h2>Product Description</h2>
            <p>{product.description}</p>
          </div>
        )}

        {/* Related products */}
        {related.length > 0 && (
          <div className="hm-product-page__related">
            <h2>You might also like</h2>
            <div className="hm-marketplace__grid">
              {related.map((p) => (
                <ProductCard key={p._id} product={p}
                  onAddToCart={(prod) => addItem({
                    productId: prod._id, name: prod.name, price: prod.price,
                    imageUrl: prod.images?.[0]?.url || '', shopId: prod.shop?._id || '', shopName: prod.shop?.name || ''
                  })} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
