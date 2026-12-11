import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext.jsx'
import { formatTZS } from '../../utils/currency.js'
import './CustomerPages.css'

export default function Cart() {
  const { items, removeItem, updateQty, total } = useCart()

  if (items.length === 0) {
    return (
      <div className="hm-customer-page hm-page">
        <div className="hm-container">
          <div className="hm-empty">
            <span className="hm-empty__icon">🛍️</span>
            <p className="hm-empty__title">Your cart is empty</p>
            <p className="hm-empty__desc">Browse the marketplace and add products to your cart.</p>
            <Link className="hm-btn hm-btn-primary" to="/marketplace">Browse Marketplace</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="hm-customer-page hm-page">
      <div className="hm-container">
        <div className="hm-page-heading">
          <h1>Your Cart</h1>
          <p>{items.length} {items.length === 1 ? 'item' : 'items'}</p>
        </div>

        <div className="hm-table-wrapper">
          <table className="hm-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.productId}>
                  <td>{item.name}</td>
                  <td>{formatTZS(item.price)}</td>
                  <td>
                    <input
                      type="number" min={1} value={item.quantity}
                      onChange={(e) => updateQty(item.productId, Number(e.target.value))}
                      style={{ width: 60, padding: '4px 8px', border: '1px solid var(--hm-border)', borderRadius: 6 }}
                    />
                  </td>
                  <td><strong>{formatTZS(item.price * item.quantity)}</strong></td>
                  <td>
                    <button className="hm-btn hm-btn-danger hm-btn-sm"
                      onClick={() => removeItem(item.productId)}>Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ display:'flex', justifyContent:'flex-end', gap:16, marginTop:24, alignItems:'center' }}>
          <span style={{ fontSize:18, fontWeight:700 }}>Total: {formatTZS(total)}</span>
          <Link className="hm-btn hm-btn-primary" to="/customer/checkout">Proceed to Checkout</Link>
        </div>
      </div>
    </div>
  )
}
