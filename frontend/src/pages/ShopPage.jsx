import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { shopApi } from '../services/api.js'
import { useCart } from '../context/CartContext.jsx'
import ProductCard from '../components/ProductCard.jsx'

const FALLBACK_COVER = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1200" height="300" viewBox="0 0 1200 300"%3E%3Crect width="1200" height="300" fill="%23ffedd5"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%23f97316" font-size="80" font-family="sans-serif"%3E🏪%3C/text%3E%3C/svg%3E'

export default function ShopPage() {
  const { slug } = useParams()
  const { addItem } = useCart()
  const [shop,     setShop]     = useState(null)
  const [products, setProducts] = useState([])
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState('')
  const [copied,   setCopied]   = useState(false)

  useEffect(() => {
    setLoading(true)
    shopApi.getBySlug(slug)
      .then(({ shop, products }) => {
        setShop(shop)
        setProducts(products || [])
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [slug])

  const shareWhatsApp = () => {
    const url   = window.location.href
    const msg   = `Check out ${shop.name} on HappyMart! ${url}`
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank')
  }
  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) return <div className="hm-loading-center" style={{ minHeight:400 }}><div className="hm-spinner" /></div>
  if (error)   return (
    <div className="hm-page"><div className="hm-container">
      <div className="hm-alert hm-alert-error" style={{ marginTop:40 }}>{error}</div>
      <Link className="hm-btn hm-btn-ghost" to="/marketplace" style={{ marginTop:16 }}>← Back</Link>
    </div></div>
  )
  if (!shop)   return null

  return (
    <div className="hm-page">
      {/* Cover */}
      <div style={{ width:'100%', height:220, overflow:'hidden', background:'var(--hm-orange-pale)' }}>
        <img src={shop.coverUrl || FALLBACK_COVER} alt="Cover"
          style={{ width:'100%', height:'100%', objectFit:'cover' }} />
      </div>

      <div className="hm-container">
        {/* Shop header */}
        <div style={{ display:'flex', alignItems:'flex-end', gap:20, marginTop:-36, marginBottom:28, flexWrap:'wrap' }}>
          <div style={{ width:88, height:88, borderRadius:'var(--hm-radius-lg)', overflow:'hidden',
            border:'3px solid var(--hm-white)', background:'var(--hm-orange-pale)',
            display:'flex', alignItems:'center', justifyContent:'center', fontSize:40, flexShrink:0 }}>
            {shop.logoUrl
              ? <img src={shop.logoUrl} alt={shop.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
              : '🏪'}
          </div>
          <div style={{ flex:1, minWidth:200 }}>
            <h1 style={{ fontSize:26, fontWeight:800 }}>{shop.name}</h1>
            {shop.city && <p style={{ fontSize:13, color:'var(--hm-text-muted)' }}>📍 {shop.address ? `${shop.address}, ` : ''}{shop.city}</p>}
            {shop.description && <p style={{ fontSize:14, color:'var(--hm-text-secondary)', marginTop:4 }}>{shop.description}</p>}
          </div>
          <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
            <button className="hm-btn hm-btn-ghost hm-btn-sm" onClick={shareWhatsApp}>📱 Share on WhatsApp</button>
            <button className="hm-btn hm-btn-ghost hm-btn-sm" onClick={copyLink}>{copied ? '✓ Copied!' : '🔗 Copy link'}</button>
          </div>
        </div>

        <p style={{ fontWeight:600, marginBottom:20 }}>
          {products.length} product{products.length !== 1 ? 's' : ''}
        </p>

        {products.length === 0 ? (
          <div className="hm-empty">
            <span className="hm-empty__icon">📦</span>
            <p className="hm-empty__title">No products yet</p>
            <p className="hm-empty__desc">This shop hasn't added any products.</p>
          </div>
        ) : (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(220px, 1fr))', gap:18, marginBottom:40 }}>
            {products.map((p) => (
              <ProductCard key={p._id} product={p}
                onAddToCart={(prod) => addItem({
                  productId: prod._id, name: prod.name, price: prod.price,
                  imageUrl: prod.images?.[0]?.url || '', shopId: shop._id, shopName: shop.name,
                })} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
