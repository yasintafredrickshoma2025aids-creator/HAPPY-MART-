import { Link } from 'react-router-dom'
import './CustomerPages.css'

export default function MyOrders() {
  return (
    <div className="hm-customer-page hm-page">
      <div className="hm-container">
        <div className="hm-page-heading">
          <h1>My Orders</h1>
          <p>View your order history and delivery status.</p>
        </div>
        <div className="hm-empty">
          <span className="hm-empty__icon">📦</span>
          <p className="hm-empty__title">No orders yet</p>
          <p className="hm-empty__desc">Your orders will appear here after you place them.</p>
          <Link className="hm-btn hm-btn-primary" to="/marketplace">Start Shopping</Link>
        </div>
      </div>
    </div>
  )
}
