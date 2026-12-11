import { useState, useEffect } from 'react'
import { orderApi } from '../../services/api.js'
import { formatTZS } from '../../utils/currency.js'
import './SellerPages.css'

const STATUS_FLOW = ['pending', 'confirmed', 'processing', 'shipped', 'delivered']
const STATUS_COLORS = {
  pending:    'hm-badge-yellow',
  confirmed:  'hm-badge-blue',
  processing: 'hm-badge-blue',
  shipped:    'hm-badge-orange',
  delivered:  'hm-badge-green',
  cancelled:  'hm-badge-red',
}

export default function ManageOrders() {
  const [orders,  setOrders]  = useState([])
  const [loading, setLoading] = useState(true)
  const [msg,     setMsg]     = useState('')

  useEffect(() => {
    orderApi.getSellerOrders()
      .then(({ orders }) => setOrders(orders || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const updateStatus = async (orderId, status) => {
    try {
      const { order } = await orderApi.updateStatus(orderId, status)
      setOrders((p) => p.map((o) => o._id === order._id ? order : o))
      setMsg(`Order status updated to "${status}".`)
    } catch (err) {
      setMsg(err.message)
    }
  }

  if (loading) return <div className="hm-loading-center"><div className="hm-spinner" /></div>

  return (
    <div className="hm-seller-page hm-page">
      <div className="hm-container">
        <div className="hm-page-heading">
          <h1>Manage Orders</h1>
          <p>{orders.length} order{orders.length !== 1 ? 's' : ''} from your shop</p>
        </div>

        {msg && <div className="hm-alert hm-alert-info" style={{ marginBottom:16 }}>{msg}</div>}

        {orders.length === 0 ? (
          <div className="hm-empty">
            <span className="hm-empty__icon">📋</span>
            <p className="hm-empty__title">No orders yet</p>
            <p className="hm-empty__desc">Orders from customers will appear here.</p>
          </div>
        ) : (
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            {orders.map((order) => {
              // Filter to only this seller's items
              const myItems = order.items
              return (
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

                  {/* Customer */}
                  <div style={{ fontSize:13, color:'var(--hm-text-secondary)', marginBottom:12 }}>
                    <strong>Customer:</strong> {order.customer?.name} · {order.customer?.phone || 'No phone'}
                    {order.delivery?.fullAddress && (
                      <span style={{ marginLeft:8 }}>📍 {order.delivery.fullAddress}, {order.delivery.city}</span>
                    )}
                  </div>

                  {/* Items */}
                  <div style={{ marginBottom:12 }}>
                    {myItems.map((item, i) => (
                      <div key={i} style={{ display:'flex', gap:10, alignItems:'center', marginBottom:6 }}>
                        {item.imageUrl && <img src={item.imageUrl} alt={item.name}
                          style={{ width:44, height:44, objectFit:'cover', borderRadius:6 }} />}
                        <div style={{ flex:1, fontSize:14 }}>
                          <span style={{ fontWeight:600 }}>{item.name}</span>
                          <span style={{ marginLeft:8, color:'var(--hm-text-muted)' }}>×{item.quantity}</span>
                        </div>
                        <span style={{ fontWeight:700, color:'var(--hm-orange-dark)' }}>
                          {formatTZS(item.subtotal)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Status actions */}
                  {order.status !== 'cancelled' && order.status !== 'delivered' && (
                    <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                      {STATUS_FLOW
                        .filter((s) => STATUS_FLOW.indexOf(s) > STATUS_FLOW.indexOf(order.status))
                        .slice(0, 2)
                        .map((s) => (
                          <button key={s} className="hm-btn hm-btn-primary hm-btn-sm"
                            onClick={() => updateStatus(order._id, s)}>
                            Mark as {s}
                          </button>
                        ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
