/**
 * Public product detail page.
 * URL: /product/:id
 * Full implementation in Stage 4 (connects to MongoDB).
 * For Stage 2: renders a clean loading shell.
 */

import { useParams, Link } from 'react-router-dom'
import './ProductPage.css'

export default function ProductPage() {
  const { id } = useParams()

  return (
    <div className="hm-product-page hm-page">
      <div className="hm-container">
        <Link to="/marketplace" className="hm-product-page__back">← Back to marketplace</Link>

        <div className="hm-empty" style={{ marginTop: 48 }}>
          <span className="hm-empty__icon">📦</span>
          <p className="hm-empty__title">Product page coming in Stage 4</p>
          <p className="hm-empty__desc">
            Product ID: <code>{id}</code><br />
            This page will display the full product details, photos, seller info,
            pricing in TSh, and sharing buttons.
          </p>
          <Link className="hm-btn hm-btn-primary" to="/marketplace">Browse marketplace</Link>
        </div>
      </div>
    </div>
  )
}
