import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { useCart } from '../../context/CartContext.jsx'
import { orderApi } from '../../services/api.js'
import { formatTZS } from '../../utils/currency.js'
import { TZ_DEFAULT_CENTER, TZ_DEFAULT_ZOOM, TZ_REGIONS } from '../../utils/tanzania.js'
import './CustomerPages.css'

// Fix Leaflet default icon (Vite/Webpack asset issue)
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl:       'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl:     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

function PinSelector({ position, setPosition }) {
  useMapEvents({
    click(e) { setPosition([e.latlng.lat, e.latlng.lng]) },
  })
  return position ? <Marker position={position} /> : null
}

export default function Checkout() {
  const { items, total, clearCart } = useCart()
  const navigate = useNavigate()

  const [position, setPosition] = useState([TZ_DEFAULT_CENTER.lat, TZ_DEFAULT_CENTER.lng])
  const [form, setForm] = useState({
    fullAddress: '', city: 'Dar es Salaam', region: 'Dar es Salaam', notes: '',
  })
  const [placing, setPlacing] = useState(false)
  const [error,   setError]   = useState('')

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setPosition([pos.coords.latitude, pos.coords.longitude]),
        () => {} // keep default if denied
      )
    }
  }, [])

  if (items.length === 0) {
    return (
      <div className="hm-customer-page hm-page">
        <div className="hm-container">
          <div className="hm-empty">
            <span className="hm-empty__icon">🛍️</span>
            <p className="hm-empty__title">Your cart is empty</p>
            <Link className="hm-btn hm-btn-primary" to="/marketplace">Browse marketplace</Link>
          </div>
        </div>
      </div>
    )
  }

  const handlePlace = async (e) => {
    e.preventDefault()
    if (!form.fullAddress.trim()) { setError('Enter your delivery address.'); return }
    setPlacing(true)
    setError('')
    try {
      const orderItems = items.map((i) => ({ productId: i.productId, quantity: i.quantity }))
      const delivery   = {
        fullAddress: form.fullAddress.trim(),
        city:        form.city,
        region:      form.region,
        notes:       form.notes.trim(),
        lat:         position[0],
        lng:         position[1],
      }
      const { order } = await orderApi.create({ items: orderItems, delivery })
      clearCart()
      navigate(`/customer/orders?placed=${order._id}`)
    } catch (err) {
      setError(err.message)
    } finally {
      setPlacing(false)
    }
  }

  return (
    <div className="hm-customer-page hm-page">
      <div className="hm-container">
        <div className="hm-page-heading">
          <h1>Checkout</h1>
          <p>Confirm your order and select delivery location.</p>
        </div>

        <div className="hm-checkout-layout">
          {/* Map + address */}
          <div>
            <h2 style={{ fontSize:17, fontWeight:700, marginBottom:12 }}>📍 Select Delivery Location</h2>
            <p style={{ fontSize:13, color:'var(--hm-text-muted)', marginBottom:12 }}>
              Click anywhere on the map to pin your delivery location.
            </p>

            <div style={{ borderRadius:'var(--hm-radius-lg)', overflow:'hidden', border:'1px solid var(--hm-border)', marginBottom:16, height:320 }}>
              <MapContainer
                center={position}
                zoom={TZ_DEFAULT_ZOOM}
                style={{ height:'100%', width:'100%' }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                />
                <PinSelector position={position} setPosition={setPosition} />
              </MapContainer>
            </div>

            <p style={{ fontSize:12, color:'var(--hm-text-muted)', marginBottom:16 }}>
              Pin: {position[0].toFixed(5)}, {position[1].toFixed(5)}
            </p>

            <form onSubmit={handlePlace} style={{ display:'flex', flexDirection:'column', gap:14 }}>
              <div className="hm-form-group">
                <label className="hm-label">Full Address *</label>
                <input className="hm-input" value={form.fullAddress}
                  onChange={(e) => setForm((p) => ({ ...p, fullAddress: e.target.value }))}
                  placeholder="e.g. Msimbazi Street, Ilala, Dar es Salaam" required />
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
                <div className="hm-form-group">
                  <label className="hm-label">City</label>
                  <input className="hm-input" value={form.city}
                    onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))} />
                </div>
                <div className="hm-form-group">
                  <label className="hm-label">Region</label>
                  <select className="hm-select" value={form.region}
                    onChange={(e) => setForm((p) => ({ ...p, region: e.target.value }))}>
                    {TZ_REGIONS.map((r) => <option key={r}>{r}</option>)}
                  </select>
                </div>
              </div>
              <div className="hm-form-group">
                <label className="hm-label">Delivery Notes (optional)</label>
                <textarea className="hm-textarea" rows={2} value={form.notes}
                  onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                  placeholder="e.g. Call when you arrive, gate is blue" />
              </div>

              {error && <div className="hm-alert hm-alert-error">{error}</div>}

              <button className="hm-btn hm-btn-primary" type="submit" disabled={placing}
                style={{ minHeight:48 }}>
                {placing ? 'Placing order…' : `Place Order · ${formatTZS(total)}`}
              </button>
              <p style={{ fontSize:12, color:'var(--hm-text-muted)', textAlign:'center' }}>
                Payment: Cash on Delivery
              </p>
            </form>
          </div>

          {/* Order summary */}
          <div>
            <h2 style={{ fontSize:17, fontWeight:700, marginBottom:12 }}>Order Summary</h2>
            <div className="hm-card" style={{ padding:20 }}>
              {items.map((item) => (
                <div key={item.productId} style={{ display:'flex', justifyContent:'space-between', gap:12, marginBottom:12, fontSize:14 }}>
                  <div style={{ display:'flex', gap:10, alignItems:'center', flex:1, minWidth:0 }}>
                    {item.imageUrl && <img src={item.imageUrl} alt={item.name}
                      style={{ width:40, height:40, objectFit:'cover', borderRadius:6, flexShrink:0 }} />}
                    <div style={{ minWidth:0 }}>
                      <p style={{ fontWeight:600, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{item.name}</p>
                      <p style={{ fontSize:12, color:'var(--hm-text-muted)' }}>×{item.quantity}</p>
                    </div>
                  </div>
                  <span style={{ fontWeight:700, flexShrink:0 }}>{formatTZS(item.price * item.quantity)}</span>
                </div>
              ))}
              <hr className="hm-divider" />
              <div style={{ display:'flex', justifyContent:'space-between', fontWeight:800, fontSize:16 }}>
                <span>Total</span>
                <span style={{ color:'var(--hm-orange-dark)' }}>{formatTZS(total)}</span>
              </div>
            </div>
            <Link className="hm-btn hm-btn-ghost" to="/customer/cart" style={{ marginTop:12, width:'100%', justifyContent:'center' }}>
              ← Edit cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
