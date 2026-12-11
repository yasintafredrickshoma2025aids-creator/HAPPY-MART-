/**
 * Public shop page.
 * URL: /shop/:slug
 * Full implementation in Stage 3.
 */

import { useParams, Link } from 'react-router-dom'

export default function ShopPage() {
  const { slug } = useParams()

  return (
    <div className="hm-page">
      <div className="hm-container">
        <div className="hm-empty" style={{ marginTop: 48 }}>
          <span className="hm-empty__icon">🏪</span>
          <p className="hm-empty__title">Shop page coming in Stage 3</p>
          <p className="hm-empty__desc">
            Shop: <code>{slug}</code><br />
            This page will display the seller's shop, all their products, and social sharing links.
          </p>
          <Link className="hm-btn hm-btn-primary" to="/marketplace">Browse marketplace</Link>
        </div>
      </div>
    </div>
  )
}
