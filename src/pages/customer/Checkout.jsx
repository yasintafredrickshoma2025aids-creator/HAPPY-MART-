import { Link } from 'react-router-dom'
import './CustomerPages.css'

export default function Checkout() {
  return (
    <div className="hm-customer-page hm-page">
      <div className="hm-container">
        <div className="hm-page-heading">
          <h1>Checkout</h1>
          <p>Select your delivery location and confirm your order.</p>
        </div>
        <div className="hm-empty">
          <span className="hm-empty__icon">📍</span>
          <p className="hm-empty__title">Checkout with map delivery coming in Stage 6</p>
          <p className="hm-empty__desc">
            You'll pin your delivery location on a Dar es Salaam map and place your order here.
          </p>
          <Link className="hm-btn hm-btn-ghost" to="/customer/cart">← Back to cart</Link>
        </div>
      </div>
    </div>
  )
}
