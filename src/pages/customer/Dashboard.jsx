import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import './CustomerPages.css'

export default function CustomerDashboard() {
  const { user } = useAuth()

  return (
    <div className="hm-customer-page hm-page">
      <div className="hm-container">
        <div className="hm-page-heading">
          <h1>Hi, {user?.name?.split(' ')[0] || 'there'} 👋</h1>
          <p>Welcome to your HappyMart account.</p>
        </div>

        <div className="hm-stats-grid">
          {[
            { label: 'Orders Placed',  value: '0', icon: '📦' },
            { label: 'Cart Items',     value: '0', icon: '🛍️' },
            { label: 'Total Spent',    value: 'TSh 0', icon: '💰' },
          ].map(({ label, value, icon }) => (
            <div key={label} className="hm-stat-card">
              <div className="hm-stat-card__label">{icon} {label}</div>
              <div className="hm-stat-card__value">{value}</div>
            </div>
          ))}
        </div>

        <div className="hm-customer-page__links">
          <Link to="/marketplace"      className="hm-btn hm-btn-primary">Browse Marketplace</Link>
          <Link to="/customer/cart"    className="hm-btn hm-btn-secondary">View Cart</Link>
          <Link to="/customer/orders"  className="hm-btn hm-btn-ghost">My Orders</Link>
        </div>
      </div>
    </div>
  )
}
