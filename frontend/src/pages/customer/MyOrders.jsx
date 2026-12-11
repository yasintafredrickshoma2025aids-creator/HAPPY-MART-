import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { orderApi } from '../../services/api.js'
import { formatTZS } from '../../utils/currency.js'
import './CustomerPages.css'

const STATUS_COLORS = {
  pending:    'hm-badge-yellow',
  confirmed:  'hm-badge-blue',
  processing: 'hm-badge-blue',
  shipped:    'hm-badge-orange',
  delivered:  'hm-badge-green',
  cancelled:  'hm-badge-red',
}

export default function MyOrders() {
  const [orders,  setOrders]  = useState([])
  const [loading, setLoading] = useState(true)
  const [searchParams] = useSearchParams()
  const justPlaced = searchParams.get('placed')

  useEffect(() => {
    orderApi.getMyOrders()
      .then(({ orders }) => setOrders(orders || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="hm-loading-center"><div className="hm-spinner" /></div>

  return (
    <div className="hm-customer-page hm-page">
      <div className="hm-container">
        <div className="hm-page-heading">
          <h1>My Orders</h1>
          <p>{orders.length} order{orders.length !== 1 ? 's' : ''}</p>
        </div>

        {justPlaced && (
          <div className="hm-alert hm-alert-success" style={{ marginBottom:20 }}>
            ✅ Order placed successfully! Your order ID is #{justPlaced.slice(-6).toUpperCase()}.
            The seller will confirm it shortly.
          </div>
        )}

        {orders.length === 0 ? (
          <div className="hm-empty">
            <span className="hm-empty__icon">📦</span>
            <p className="hm-empty__title">No orders yet</p>
            <p className="hm-empty__desc">Your orders will appear here after you place them.</p>
            <Link className="hm-btn hm-btn-primary" to="/marketplace">Start Shopping</Link>
          </div>
        ) : (
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            {orders.map((order) => (
              <div key={order._id} className="hm-card" style={{ padding:20 }}>
                <div style={{ display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:8, marginBottom:12 }}>
                  <div>
                    <span style={{ fontWeight:700 }}>Order #{order._id.slice(-6).toUpperCase()}</span>
                    <span style={{ marginLeft:12, fontSize:13, color:'var(--hm-text-muted)' }}>
                      {new Date(order.createdAt).toLocaleDateString('en-TZ')}
                    </span>
                  </div>
                  <span className={`hm-badge ${STATUS_COLORS[order.status] || 'hm-badge-yellow'}`}>
                    {order.status}
                  </span>
                </div>

                {/* Items summary */}
                <div style={{ marginBottom:12 }}>
                  {order.items.slice(0, 3).map((item, i) => (
                    <div key={i} style={{ display:'flex', alignItems:'center', gap:10, marginBottom:6, fontSize:14 }}>
                      {item.imageUrl && <img src={item.imageUrl} alt={item.name}
                        style={{ width:40, height:40, objectFit:'cover', borderRadius:6 }} />}
                      <span style={{ flex:1 }}>{item.name} ×{item.quantity}</span>
                      <span style={{ fontWeight:700 }}>{formatTZS(item.subtotal)}</span>
                    </div>
                  ))}
                  {order.items.length > 3 && (
                    <p style={{ fontSize:13, color:'var(--hm-text-muted)' }}>+{order.items.length - 3} more items</p>
                  )}
                </div>

                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:8 }}>
                  {order.delivery?.fullAddress && (
                    <span style={{ fontSize:13, color:'var(--hm-text-muted)' }}>
                      📍 {order.delivery.fullAddress}
                    </span>
                  )}
                  <span style={{ fontWeight:800, color:'var(--hm-orange-dark)', fontSize:16 }}>
                    Total: {formatTZS(order.total)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
