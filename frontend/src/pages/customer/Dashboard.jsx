import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { orderApi } from '../../services/api.js'
import { useCart } from '../../context/CartContext.jsx'
import { formatTZS } from '../../utils/currency.js'
import './CustomerPages.css'

export default function CustomerDashboard() {
  const { user } = useAuth()
  const { count, total } = useCart()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    orderApi.getMyOrders()
      .then(({ orders }) => setOrders(orders || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const totalSpent = orders.reduce((s, o) => s + (o.status !== 'cancelled' ? o.total : 0), 0)

  return (
    <div className="hm-customer-page hm-page">
      <div className="hm-container">
        <div className="hm-page-heading">
          <h1>Hi, {user?.name?.split(' ')[0]} 👋</h1>
          <p>Welcome to your HappyMart account.</p>
        </div>

        {loading ? (
          <div className="hm-loading-center"><div className="hm-spinner" /></div>
        ) : (
          <>
            <div className="hm-stats-grid">
              {[
                { label:'Orders Placed',  value: orders.length, icon:'📦' },
                { label:'Cart Items',     value: count,         icon:'🛍️' },
                { label:'Cart Total',     value: formatTZS(total), icon:'💳' },
                { label:'Total Spent',    value: formatTZS(totalSpent), icon:'💰' },
              ].map(({ label, value, icon }) => (
                <div key={label} className="hm-stat-card">
                  <div className="hm-stat-card__label">{icon} {label}</div>
                  <div className="hm-stat-card__value">{value}</div>
                </div>
              ))}
            </div>

            <div className="hm-customer-page__links">
              <Link to="/marketplace"     className="hm-btn hm-btn-primary">Browse Marketplace</Link>
              <Link to="/customer/cart"   className="hm-btn hm-btn-secondary">View Cart</Link>
              <Link to="/customer/orders" className="hm-btn hm-btn-ghost">My Orders</Link>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
