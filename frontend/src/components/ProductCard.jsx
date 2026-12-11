/**
 * ProductCard – reusable card for the marketplace grid.
 *
 * Props:
 *   product     – MongoDB product document
 *                 { _id, name, price, images: [{url, publicId}],
 *                   category, shop: { name, slug } }
 *   onAddToCart – optional (product) => void
 *
 * FIX: images are stored in product.images[0].url (array of objects).
 *      The old code read product.imageUrl which never exists on a real
 *      product document, so every card showed "No image".
 */

import { Link } from 'react-router-dom'
import { formatTZS } from '../utils/currency.js'
import './ProductCard.css'

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f1f5f9'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2394a3b8' font-size='16' font-family='sans-serif'%3ENo image%3C/text%3E%3C/svg%3E"

export default function ProductCard({ product, onAddToCart }) {
  if (!product) return null

  const { _id, name, price, images, category, shop } = product

  // ── The fix: read images[0].url, not imageUrl ──
  const imageUrl = images?.[0]?.url || ''

  const effectivePrice = product.discountPercent > 0
    ? price * (1 - product.discountPercent / 100)
    : price

  return (
    <article className="hm-product-card hm-card">
      <Link to={`/product/${_id}`} className="hm-product-card__img-link">
        <img
          className="hm-product-card__img"
          src={imageUrl || FALLBACK_IMAGE}
          alt={name}
          onError={(e) => {
            e.currentTarget.onerror = null
            e.currentTarget.src = FALLBACK_IMAGE
          }}
          loading="lazy"
        />
        {product.discountPercent > 0 && (
          <span className="hm-product-card__discount-badge">
            -{product.discountPercent}%
          </span>
        )}
      </Link>

      <div className="hm-product-card__body">
        {category && (
          <span className="hm-badge hm-badge-orange hm-product-card__cat">{category}</span>
        )}

        <Link to={`/product/${_id}`} className="hm-product-card__name">
          {name}
        </Link>

        {shop && (
          <Link to={`/shop/${shop.slug}`} className="hm-product-card__shop">
            🏪 {shop.name}
          </Link>
        )}

        <div className="hm-product-card__footer">
          <div className="hm-product-card__price-col">
            <span className="hm-product-card__price">{formatTZS(effectivePrice)}</span>
            {product.discountPercent > 0 && (
              <span className="hm-product-card__original">{formatTZS(price)}</span>
            )}
          </div>

          {onAddToCart && (
            <button
              className="hm-btn hm-btn-primary hm-btn-sm hm-product-card__btn"
              onClick={(e) => {
                e.preventDefault()
                onAddToCart(product)
              }}
              aria-label={`Add ${name} to cart`}
            >
              Add
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
