import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="hm-footer">
      <div className="hm-footer__inner hm-container">
        <div className="hm-footer__grid">

          {/* Brand column */}
          <div className="hm-footer__brand">
            <div className="hm-footer__logo">
              <span>🛒</span>
              <span>Happy<span className="hm-footer__logo-accent">Mart</span></span>
            </div>
            <p className="hm-footer__tagline">
              Tanzania's trusted multi-vendor marketplace. Connect buyers and sellers across Dar es Salaam and beyond.
            </p>
            <div className="hm-footer__social">
              <a href="https://wa.me/255" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">📱</a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">📘</a>
            </div>
          </div>

          {/* Quick links */}
          <div className="hm-footer__col">
            <h4>Marketplace</h4>
            <ul>
              <li><Link to="/marketplace">Browse Products</Link></li>
              <li><Link to="/marketplace?category=Fashion+%26+Clothing">Fashion</Link></li>
              <li><Link to="/marketplace?category=Electronics">Electronics</Link></li>
              <li><Link to="/marketplace?category=Accessories+%26+Jewelry">Accessories</Link></li>
            </ul>
          </div>

          {/* Seller links */}
          <div className="hm-footer__col">
            <h4>Sell on HappyMart</h4>
            <ul>
              <li><Link to="/register?role=seller">Register as Seller</Link></li>
              <li><Link to="/seller/dashboard">Seller Dashboard</Link></li>
              <li><Link to="/seller/products/add">Add Product</Link></li>
            </ul>
          </div>

          {/* Help links */}
          <div className="hm-footer__col">
            <h4>Help & Info</h4>
            <ul>
              <li><Link to="/about">About HappyMart</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><a href="tel:+255000000000">+255 000 000 000</a></li>
              <li><a href="mailto:hello@happymart.co.tz">hello@happymart.co.tz</a></li>
            </ul>
          </div>
        </div>

        <div className="hm-footer__bottom">
          <p>© {new Date().getFullYear()} HappyMart Tanzania. All rights reserved.</p>
          <p className="hm-footer__location">📍 Dar es Salaam, Tanzania</p>
        </div>
      </div>
    </footer>
  )
}
