import { Link } from 'react-router-dom'
import './SellerPages.css'

export default function ManageOrders() {
  return (
    <div className="hm-seller-page hm-page">
      <div className="hm-container">
        <div className="hm-page-heading">
          <h1>Manage Orders</h1>
          <p>View and process orders from your customers.</p>
        </div>
        <div className="hm-empty">
          <span className="hm-empty__icon">📋</span>
          <p className="hm-empty__title">Order management coming in Stage 6</p>
          <p className="hm-empty__desc">Incoming orders will appear here with the customer's delivery location.</p>
          <Link className="hm-btn hm-btn-ghost" to="/seller/dashboard">← Back to dashboard</Link>
        </div>
      </div>
    </div>
  )
}
