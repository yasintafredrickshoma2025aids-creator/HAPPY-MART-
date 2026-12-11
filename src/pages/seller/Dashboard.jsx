/**
 * Seller Dashboard – Stage 2 scaffold.
 * Full implementation in Stage 3 (Shop) and Stage 4 (Products).
 */

import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import './SellerPages.css'

export default function SellerDashboard() {
  const { user } = useAuth()

  return (
    <div className="hm-seller-page hm-page">
      <div className="hm-container">
        <div className="hm-page-heading">
          <h1>Welcome back, {user?.name?.split(' ')[0] || 'Seller'} 👋</h1>
          <p>Manage your shop, products, and orders from here.</p>
        </div>

        {/* Quick stats */}
        <div className="hm-stats-grid">
          {[
            { label: 'Total Products', value: '0',  icon: '📦', note: 'Add your first product' },
            { label: 'Active Orders',  value: '0',  icon: '📋', note: 'No orders yet' },
            { label: 'Total Sales',    value: 'TSh 0', icon: '💰', note: 'Start selling to earn' },
            { label: 'Shop Views',     value: '0',  icon: '👁️', note: 'Share your shop link' },
          ].map(({ label, value, icon, note }) => (
            <div key={label} className="hm-stat-card">
              <div className="hm-stat-card__label">{icon} {label}</div>
              <div className="hm-stat-card__value">{value}</div>
              <div className="hm-stat-card__sub">{note}</div>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <h2 className="hm-seller-page__section-title">Quick Actions</h2>
        <div className="hm-seller-page__actions">
          {[
            { to: '/seller/shop',          icon: '🏪', title: 'Set Up Your Shop',    desc: 'Create or edit your shop profile' },
            { to: '/seller/products/add',  icon: '➕', title: 'Add Product',         desc: 'Upload a photo and set your price' },
            { to: '/seller/products',      icon: '📦', title: 'Manage Products',     desc: 'Edit, delete and view your listings' },
            { to: '/seller/orders',        icon: '📋', title: 'View Orders',         desc: 'See incoming orders from customers' },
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

        <div className="hm-alert hm-alert-info" style={{ marginTop: 32 }}>
          <span>ℹ️</span>
          <div>
            <strong>Getting started:</strong> First create your shop, then add your products.
            Share your shop link on WhatsApp and Facebook to bring customers to HappyMart.
          </div>
        </div>
      </div>
    </div>
  )
}
