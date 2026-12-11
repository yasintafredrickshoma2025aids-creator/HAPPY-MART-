/**
 * HappyMart Homepage – fetches real products and shops from the backend.
 */

import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { PRODUCT_CATEGORIES } from '../utils/tanzania.js'
import { productApi, shopApi } from '../services/api.js'
import { useCart } from '../context/CartContext.jsx'
import ProductCard from '../components/ProductCard.jsx'
import ShopCard from '../components/ShopCard.jsx'
import './Home.css'

/* Category icons mapping */
const CATEGORY_ICONS = {
  'Fashion & Clothing':      '👗',
  'Shoes & Footwear':        '👟',
  'Accessories & Jewelry':   '💍',
  'Electronics':             '💻',
  'Phones & Tablets':        '📱',
  'Home & Kitchen':          '🏠',
  'Beauty & Personal Care':  '💄',
  'Baby & Kids':             '🍼',
  'Sports & Outdoors':       '⚽',
  'Books & Stationery':      '📚',
  'Food & Groceries':        '🛒',
  'Health & Wellness':       '💊',
  'Tools & Hardware':        '🔧',
  'Toys & Games':            '🎮',
  'Other':                   '📦',
}

/* Featured category tiles (top 8) */
const FEATURED_CATEGORIES = PRODUCT_CATEGORIES.slice(0, 8)

/* Sample price points to show the TZS currency in context */
const SAMPLE_PRICES = [
  { label: 'Accessories', from: 'TSh 5,000' },
  { label: 'Fashion',     from: 'TSh 15,000' },
  { label: 'Electronics', from: 'TSh 25,000' },
  { label: 'Phones',      from: 'TSh 45,000' },
]

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [featuredShops,    setFeaturedShops]    = useState([])
  const { addItem } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    productApi.getAll({ limit: 8, sort: 'newest' })
      .then(({ products }) => setFeaturedProducts(products || []))
      .catch(() => {})
    shopApi.getAll()
      .then(({ shops }) => setFeaturedShops((shops || []).slice(0, 4)))
      .catch(() => {})
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/marketplace?search=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const handleAddToCart = (product) => {
    addItem({
      productId: product._id, name: product.name, price: product.price,
      imageUrl: product.images?.[0]?.url || '', shopId: product.shop?._id || '', shopName: product.shop?.name || '',
    })
  }

  return (
    <main className="hm-home">

      {/* ======= HERO ======= */}
      <section className="hm-hero">
        <div className="hm-hero__bg" aria-hidden="true" />
        <div className="hm-container hm-hero__content">
          <div className="hm-hero__text">
            <span className="hm-hero__eyebrow">🇹🇿 Tanzania's Online Marketplace</span>
            <h1 className="hm-hero__title">
              Shop From the Best<br />
              Sellers in <span className="hm-hero__accent">Tanzania</span>
            </h1>
            <p className="hm-hero__subtitle">
              Discover thousands of products from local businesses across Dar es Salaam.
              Fashion, electronics, accessories and much more — all in one place.
            </p>

            {/* Hero search */}
            <form className="hm-hero__search" onSubmit={handleSearch} role="search">
              <input
                type="search"
                placeholder="What are you looking for?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search products"
              />
              <button type="submit" className="hm-btn hm-btn-primary">
                Search
              </button>
            </form>

            <div className="hm-hero__cta-row">
              <Link className="hm-btn hm-btn-primary hm-btn-lg" to="/marketplace">
                Browse Marketplace
              </Link>
              <Link className="hm-btn hm-btn-secondary hm-btn-lg" to="/register?role=seller">
                Start Selling
              </Link>
            </div>
          </div>

          <div className="hm-hero__visual" aria-hidden="true">
            <div className="hm-hero__visual-card hm-hero__visual-card--1">
              <span>🛍️</span>
              <div>
                <strong>Easy Shopping</strong>
                <p>Browse &amp; order in minutes</p>
              </div>
            </div>
            <div className="hm-hero__visual-card hm-hero__visual-card--2">
              <span>📦</span>
              <div>
                <strong>Local Sellers</strong>
                <p>Support Tanzanian businesses</p>
              </div>
            </div>
            <div className="hm-hero__visual-card hm-hero__visual-card--3">
              <span>📍</span>
              <div>
                <strong>Dar es Salaam</strong>
                <p>Delivery to your location</p>
              </div>
            </div>
            {SAMPLE_PRICES.map((sp) => (
              <div key={sp.label} className="hm-hero__price-pill">
                {sp.label} from <strong>{sp.from}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======= CATEGORIES ======= */}
      <section className="hm-home-section">
        <div className="hm-container">
          <div className="hm-section-header">
            <h2 className="hm-section-title">Shop by Category</h2>
            <Link className="hm-section-link" to="/marketplace">View all →</Link>
          </div>
          <div className="hm-categories-grid">
            {FEATURED_CATEGORIES.map((cat) => (
              <Link
                key={cat}
                to={`/marketplace?category=${encodeURIComponent(cat)}`}
                className="hm-category-tile"
              >
                <span className="hm-category-tile__icon">
                  {CATEGORY_ICONS[cat] || '📦'}
                </span>
                <span className="hm-category-tile__label">{cat}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ======= FEATURED SHOPS ======= */}
      <section className="hm-home-section hm-home-section--alt">
        <div className="hm-container">
          <div className="hm-section-header">
            <h2 className="hm-section-title">Featured Shops</h2>
            <Link className="hm-section-link" to="/marketplace">See all shops →</Link>
          </div>
          {featuredShops.length === 0 ? (
            <div className="hm-featured-shops-grid">
              {[
                { name: 'Swahili Styles',    desc: 'African fashion & accessories',    emoji: '👗', city: 'Ilala, DSM' },
                { name: 'TechZone Tanzania', desc: 'Latest phones, tablets & gadgets', emoji: '📱', city: 'Kinondoni, DSM' },
                { name: 'Mama Jewelry',      desc: 'Handcrafted local jewelry & beads',emoji: '💍', city: 'Kariakoo, DSM' },
                { name: 'DSM Electronics',   desc: 'TV, audio & home electronics',     emoji: '💻', city: 'Temeke, DSM' },
              ].map((shop) => (
                <div key={shop.name} className="hm-featured-shop-card hm-card">
                  <div className="hm-featured-shop-card__logo">{shop.emoji}</div>
                  <div className="hm-featured-shop-card__info">
                    <h3>{shop.name}</h3>
                    <p>{shop.desc}</p>
                    <span className="hm-badge hm-badge-orange">📍 {shop.city}</span>
                  </div>
                  <span className="hm-featured-shop-card__coming">Coming soon</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="hm-featured-shops-grid">
              {featuredShops.map((shop) => <ShopCard key={shop._id} shop={shop} />)}
            </div>
          )}
          <p className="hm-home-note">
            🚀 Real shops appear here once sellers register.
            <Link to="/register?role=seller"> Be the first seller →</Link>
          </p>
        </div>
      </section>

      {/* ======= FEATURED PRODUCTS ======= */}
      <section className="hm-home-section">
        <div className="hm-container">
          <div className="hm-section-header">
            <h2 className="hm-section-title">Featured Products</h2>
            <Link className="hm-section-link" to="/marketplace">Browse all →</Link>
          </div>
          {featuredProducts.length === 0 ? (
            <div className="hm-featured-products-placeholder">
              <div className="hm-empty">
                <span className="hm-empty__icon">🛍️</span>
                <p className="hm-empty__title">Products coming soon</p>
                <p className="hm-empty__desc">
                  Register as a seller and add your first product — it will appear here immediately.
                </p>
                <Link className="hm-btn hm-btn-primary" to="/register?role=seller">
                  Start Selling on HappyMart
                </Link>
              </div>
            </div>
          ) : (
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(220px,1fr))', gap:18 }}>
              {featuredProducts.map((p) => (
                <ProductCard key={p._id} product={p} onAddToCart={handleAddToCart} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ======= SELLER CTA BANNER ======= */}
      <section className="hm-seller-cta">
        <div className="hm-container hm-seller-cta__inner">
          <div className="hm-seller-cta__text">
            <h2>Own a Business in Tanzania?</h2>
            <p>
              Join HappyMart and reach thousands of customers across Dar es Salaam.
              Create your shop, upload products and start earning — for free.
            </p>
            <ul className="hm-seller-cta__perks">
              <li>✅ Free seller registration</li>
              <li>✅ Upload your own product photos</li>
              <li>✅ Set your own prices in TSh</li>
              <li>✅ Manage orders from your dashboard</li>
              <li>✅ Share your shop on WhatsApp &amp; Facebook</li>
            </ul>
          </div>
          <div className="hm-seller-cta__action">
            <div className="hm-seller-cta__card">
              <span className="hm-seller-cta__emoji">🏪</span>
              <h3>Open Your Shop Today</h3>
              <p>It takes less than 5 minutes</p>
              <Link className="hm-btn hm-btn-primary hm-btn-lg" to="/register?role=seller">
                Register as Seller
              </Link>
              <Link className="hm-btn hm-btn-ghost hm-btn-sm" to="/login" style={{ marginTop: 8 }}>
                Already have an account? Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ======= HOW IT WORKS ======= */}
      <section className="hm-home-section">
        <div className="hm-container">
          <h2 className="hm-section-title" style={{ textAlign: 'center', marginBottom: 40 }}>
            How HappyMart Works
          </h2>
          <div className="hm-how-grid">
            {[
              { step: '1', icon: '📝', title: 'Create an Account',  desc: 'Register as a customer or seller in seconds.' },
              { step: '2', icon: '🏪', title: 'Set Up Your Shop',   desc: 'Sellers create a shop and upload products with real photos and TSh prices.' },
              { step: '3', icon: '🛍️', title: 'Browse & Order',    desc: 'Customers browse products, add to cart and place orders.' },
              { step: '4', icon: '📍', title: 'Delivery to You',    desc: 'Pin your delivery location on the map — seller sees exactly where to deliver.' },
            ].map(({ step, icon, title, desc }) => (
              <div key={step} className="hm-how-card">
                <div className="hm-how-card__step">{step}</div>
                <div className="hm-how-card__icon">{icon}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  )
}
