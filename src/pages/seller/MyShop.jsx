import { Link } from 'react-router-dom'
import './SellerPages.css'

export default function MyShop() {
  return (
    <div className="hm-seller-page hm-page">
      <div className="hm-container">
        <div className="hm-page-heading">
          <h1>My Shop</h1>
          <p>Create and manage your seller shop profile.</p>
        </div>
        <div className="hm-empty">
          <span className="hm-empty__icon">🏪</span>
          <p className="hm-empty__title">Shop setup coming in Stage 3</p>
          <p className="hm-empty__desc">
            You'll be able to create your shop name, description, and logo here.
          </p>
          <Link className="hm-btn hm-btn-ghost" to="/seller/dashboard">← Back to dashboard</Link>
        </div>
      </div>
    </div>
  )
}
