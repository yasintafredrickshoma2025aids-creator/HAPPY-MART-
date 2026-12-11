import { Link } from 'react-router-dom'
import './SellerPages.css'

export default function ManageProducts() {
  return (
    <div className="hm-seller-page hm-page">
      <div className="hm-container">
        <div className="hm-page-heading">
          <h1>Manage Products</h1>
          <p>Edit and delete your product listings.</p>
        </div>
        <div className="hm-empty">
          <span className="hm-empty__icon">📦</span>
          <p className="hm-empty__title">Product management coming in Stage 4</p>
          <p className="hm-empty__desc">Your products will be listed here for editing and deletion.</p>
          <div style={{ display:'flex', gap:12, flexWrap:'wrap', justifyContent:'center' }}>
            <Link className="hm-btn hm-btn-primary" to="/seller/products/add">Add Product</Link>
            <Link className="hm-btn hm-btn-ghost"   to="/seller/dashboard">← Dashboard</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
