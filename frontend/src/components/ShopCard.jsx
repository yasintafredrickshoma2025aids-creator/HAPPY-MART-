/**
 * ShopCard – reusable card for displaying a seller's shop.
 * Props:
 *   shop: { _id, name, slug, description, logoUrl, totalProducts, owner: { name } }
 */

import { Link } from 'react-router-dom'
import './ShopCard.css'

const FALLBACK_LOGO =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Crect width='80' height='80' fill='%23ffedd5'/%3E%3Ctext x='50%25' y='55%25' dominant-baseline='middle' text-anchor='middle' fill='%23f97316' font-size='36' font-family='sans-serif'%3E🏪%3C/text%3E%3C/svg%3E"

export default function ShopCard({ shop }) {
  if (!shop) return null
  const { name, slug, description, logoUrl, totalProducts } = shop

  return (
    <Link to={`/shop/${slug}`} className="hm-shop-card hm-card">
      <div className="hm-shop-card__logo-wrap">
        <img
          className="hm-shop-card__logo"
          src={logoUrl || FALLBACK_LOGO}
          alt={`${name} logo`}
          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_LOGO }}
        />
      </div>
      <div className="hm-shop-card__body">
        <h3 className="hm-shop-card__name">{name}</h3>
        {description && (
          <p className="hm-shop-card__desc">{description}</p>
        )}
        {typeof totalProducts === 'number' && (
          <span className="hm-badge hm-badge-orange hm-shop-card__count">
            {totalProducts} {totalProducts === 1 ? 'product' : 'products'}
          </span>
        )}
      </div>
    </Link>
  )
}
