import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { productApi, orderApi, shopApi } from '../../services/api.js'
import { formatTZS } from '../../utils/currency.js'
import './SellerPages.css'

export default function SellerDashboard() {
  const { user } = useAuth()
  const [stats,   setStats]   = useState({ products:0, orders:0, revenue:0, shop:null })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.allSettled([
      productApi.getMy(),
      orderApi.getSellerOrders(),
      shopApi.getMyShop(),
    ]).then(([prodRes, ordRes, shopRes]) => {
      const products = prodRes.status === 'fulfilled' ? (prodRes.value.products || []) : []
      const orders   = ordRes.status  === 'fulfilled' ? (ordRes.value.orders   || []) : []
      const shop     = shopRes.status === 'fulfilled' ? shopRes.value.shop     : null

      const revenue = orders
        .filter((o) => o.status === 'delivered')
        .reduce((sum, o) => {
          const mine = o.items.filter((i) => i.seller === user._id || i.seller?._id === user._id)
          return sum + mine.reduce((s, i) => s + i.subtotal, 0)
        }, 0)

      const pending = orders.filter((o) => o.status === 'pending').length

      setStats({ products: products.length, orders: orders.length, revenue, pending, shop })
    }).finally(() => setLoading(false))
  }, [user._id])

  if (loading) return <div className="hm-loading-center"><div className="hm-spinner" /></div>

  return (
    <div className="hm-seller-page hm-page">
      <div className="hm-container">
        <div className="hm-page-heading">
          <h1>Welcome back, {user?.name?.split(' ')[0]} 👋</h1>
          <p>Manage your shop, products and orders from here.</p>
        </div>

        {!stats.shop && (
          <div className="hm-alert hm-alert-warning" style={{ marginBottom:24 }}>
            ⚠️ You haven't created your shop yet.{' '}
            <Link to="/seller/shop" style={{ fontWeight:700 }}>Create your shop →</Link>
          </div>
        )}

        <div className="hm-stats-grid">
          {[
            { label:'Total Products',  value: stats.products,              icon:'📦' },
            { label:'Total Orders',    value: stats.orders,                icon:'📋' },
            { label:'Pending Orders',  value: stats.pending || 0,          icon:'⏳' },
            { label:'Total Revenue',   value: formatTZS(stats.revenue),    icon:'💰' },
          ].map(({ label, value, icon }) => (
            <div key={label} className="hm-stat-card">
              <div className="hm-stat-card__label">{icon} {label}</div>
              <div className="hm-stat-card__value">{value}</div>
            </div>
          ))}
        </div>

        <h2 className="hm-seller-page__section-title">Quick Actions</h2>
        <div className="hm-seller-page__actions">
          {[
            { to:'/seller/shop',           icon:'🏪', title:'My Shop',         desc:'Edit your shop profile' },
            { to:'/seller/products/add',   icon:'➕', title:'Add Product',     desc:'Upload photo & set price' },
            { to:'/seller/products',       icon:'📦', title:'My Products',     desc:'Edit, delete listings' },
            { to:'/seller/orders',         icon:'📋', title:'Orders',          desc:'View & update orders' },
          ].map(({ to, icon, title, desc }) => (
            <Link key={to} to={to} className="hm-seller-action-card hm-card">
              <span className="hm-seller-action-card__icon">{icon}</span>
              <div>
                <strong>{title}</strong>
                <p>{desc}</p>
              </div>
            </Link>
          ))}
        </div>

        {stats.shop && (
          <div className="hm-alert hm-alert-info" style={{ marginTop:24 }}>
            Your shop URL:{' '}
            <a href={`/shop/${stats.shop.slug}`} target="_blank" rel="noreferrer" style={{ fontWeight:700 }}>
              /shop/{stats.shop.slug}
            </a>
            {' '} — share this on WhatsApp and Facebook!
          </div>
        )}
      </div>
    </div>
  )
}
