import { Link } from 'react-router-dom'
import './SellerPages.css'

export default function AddProduct() {
  return (
    <div className="hm-seller-page hm-page">
      <div className="hm-container">
        <div className="hm-page-heading">
          <h1>Add Product</h1>
          <p>Upload a photo and list a new product for sale.</p>
        </div>
        <div className="hm-empty">
          <span className="hm-empty__icon">➕</span>
          <p className="hm-empty__title">Product upload form coming in Stage 4</p>
          <p className="hm-empty__desc">
            You'll upload your product photo, enter name, description, price in TSh,
            category and stock quantity here.
          </p>
          <Link className="hm-btn hm-btn-ghost" to="/seller/dashboard">← Back to dashboard</Link>
        </div>
      </div>
    </div>
  )
}
