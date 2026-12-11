import { Link } from 'react-router-dom'
import './AdminPages.css'

export default function AdminDashboard() {
  return (
    <div className="hm-admin-page hm-page">
      <div className="hm-container">
        <div className="hm-page-heading">
          <h1>Admin Dashboard</h1>
          <p>Platform overview and management tools.</p>
        </div>

        <div className="hm-stats-grid">
          {[
            { label: 'Total Users',    value: '0', icon: '👥' },
            { label: 'Active Sellers', value: '0', icon: '🏪' },
            { label: 'Products',       value: '0', icon: '📦' },
            { label: 'Orders',         value: '0', icon: '📋' },
          ].map(({ label, value, icon }) => (
            <div key={label} className="hm-stat-card">
              <div className="hm-stat-card__label">{icon} {label}</div>
              <div className="hm-stat-card__value">{value}</div>
            </div>
          ))}
        </div>

        <div className="hm-admin-page__actions">
          {[
            { to: '/admin/sellers',  label: 'Manage Sellers',   icon: '🏪' },
            { to: '/admin/customers',label: 'Manage Customers', icon: '👥' },
            { to: '/admin/products', label: 'Manage Products',  icon: '📦' },
            { to: '/admin/orders',   label: 'Manage Orders',    icon: '📋' },
          ].map(({ to, label, icon }) => (
            <Link key={to} to={to} className="hm-btn hm-btn-ghost">
              {icon} {label}
            </Link>
          ))}
        </div>

        <div className="hm-alert hm-alert-info" style={{ marginTop: 32 }}>
          Full admin management tools will be implemented in Stage 8.
        </div>
      </div>
    </div>
  )
}
