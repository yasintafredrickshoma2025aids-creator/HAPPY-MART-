/**
 * Marketplace page – browse all products from all sellers.
 * URL: /marketplace
 * Supports ?search= and ?category= query params.
 * Products are fetched from the backend in Stage 4.
 * For Stage 2, shows a placeholder state.
 */

import { Link, useSearchParams } from 'react-router-dom'
import { PRODUCT_CATEGORIES } from '../utils/tanzania.js'
import './Marketplace.css'

export default function Marketplace() {
  const [searchParams, setSearchParams] = useSearchParams()
  const search   = searchParams.get('search')   || ''
  const category = searchParams.get('category') || ''

  const handleCategory = (cat) => {
    setSearchParams(cat ? { category: cat } : {})
  }

  return (
    <div className="hm-marketplace hm-page">
      <div className="hm-container">

        {/* Page header */}
        <div className="hm-page-heading">
          <h1>
            {search   ? `Results for "${search}"`   :
             category ? category : 'All Products'}
          </h1>
          <p>
            {search || category
              ? <Link to="/marketplace" className="hm-auth-link">← Back to all products</Link>
              : 'Browse products from sellers across Tanzania'}
          </p>
        </div>

        <div className="hm-marketplace__layout">
          {/* Sidebar filters */}
          <aside className="hm-marketplace__sidebar">
            <h3>Categories</h3>
            <ul className="hm-marketplace__cats">
              <li>
                <button
                  className={`hm-marketplace__cat-btn${!category ? ' active' : ''}`}
                  onClick={() => handleCategory('')}
                >
                  All Products
                </button>
              </li>
              {PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat}>
                  <button
                    className={`hm-marketplace__cat-btn${category === cat ? ' active' : ''}`}
                    onClick={() => handleCategory(cat)}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          {/* Product grid */}
          <main className="hm-marketplace__main">
            <div className="hm-empty">
              <span className="hm-empty__icon">🛍️</span>
              <p className="hm-empty__title">No products yet</p>
              <p className="hm-empty__desc">
                Products will appear here once sellers register and add their listings.
              </p>
              <Link className="hm-btn hm-btn-primary" to="/register?role=seller">
                Become a Seller
              </Link>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
