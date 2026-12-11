import { Link } from 'react-router-dom'
import './SellerPages.css'

export default function SalesOverview() {
  return (
    <div className="hm-seller-page hm-page">
      <div className="hm-container">
        <div className="hm-page-heading">
          <h1>Sales Overview</h1>
          <p>Track your earnings and sales history.</p>
        </div>
        <div className="hm-empty">
          <span className="hm-empty__icon">💰</span>
          <p className="hm-empty__title">Sales analytics coming in Stage 7</p>
          <p className="hm-empty__desc">Your sales data in TSh will be shown here once orders start coming in.</p>
          <Link className="hm-btn hm-btn-ghost" to="/seller/dashboard">← Back to dashboard</Link>
        </div>
      </div>
    </div>
  )
}
