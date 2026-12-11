/**
 * Seller – My Shop
 * Creates or edits the seller's shop. Connects to real backend.
 */
import { useState, useEffect, useRef } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import { shopApi } from '../../services/api.js'
import { TZ_REGIONS, TZ_PLACEHOLDERS } from '../../utils/tanzania.js'
import './SellerPages.css'

export default function MyShop() {
  const { user } = useAuth()
  const [shop,    setShop]    = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving,  setSaving]  = useState(false)
  const [msg,     setMsg]     = useState({ type: '', text: '' })

  const [form, setForm] = useState({
    name: '', description: '', phone: '', address: '', city: 'Dar es Salaam', region: 'Dar es Salaam',
  })
  const [logoFile,  setLogoFile]  = useState(null)
  const [coverFile, setCoverFile] = useState(null)
  const [logoPreview,  setLogoPreview]  = useState('')
  const [coverPreview, setCoverPreview] = useState('')

  const logoRef  = useRef()
  const coverRef = useRef()

  useEffect(() => {
    shopApi.getMyShop()
      .then(({ shop }) => {
        if (shop) {
          setShop(shop)
          setForm({
            name:        shop.name        || '',
            description: shop.description || '',
            phone:       shop.phone       || '',
            address:     shop.address     || '',
            city:        shop.city        || 'Dar es Salaam',
            region:      shop.region      || 'Dar es Salaam',
          })
          setLogoPreview(shop.logoUrl   || '')
          setCoverPreview(shop.coverUrl || '')
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((p) => ({ ...p, [name]: value }))
  }

  const pickFile = (e, type) => {
    const file = e.target.files[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    if (type === 'logo')  { setLogoFile(file);  setLogoPreview(url) }
    else                  { setCoverFile(file);  setCoverPreview(url) }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim()) { setMsg({ type:'error', text:'Shop name is required.' }); return }

    setSaving(true)
    setMsg({ type:'', text:'' })
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]) => fd.append(k, v))
      if (logoFile)  fd.append('logo',  logoFile)
      if (coverFile) fd.append('cover', coverFile)

      const result = shop
        ? await shopApi.update(shop._id, fd)
        : await shopApi.create(fd)

      setShop(result.shop)
      setMsg({ type:'success', text: shop ? 'Shop updated successfully!' : 'Shop created! You can now add products.' })
      setLogoFile(null)
      setCoverFile(null)
    } catch (err) {
      setMsg({ type:'error', text: err.message })
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="hm-loading-center"><div className="hm-spinner" /></div>

  return (
    <div className="hm-seller-page hm-page">
      <div className="hm-container" style={{ maxWidth: 760 }}>
        <div className="hm-page-heading">
          <h1>{shop ? 'Edit My Shop' : 'Create Your Shop'}</h1>
          <p>{shop ? `Public URL: /shop/${shop.slug}` : 'Set up your shop to start selling on HappyMart.'}</p>
        </div>

        {msg.text && (
          <div className={`hm-alert hm-alert-${msg.type === 'error' ? 'error' : 'success'}`} style={{ marginBottom:20 }}>
            {msg.text}
          </div>
        )}

        {/* Cover preview */}
        <div className="hm-shop-cover-preview" onClick={() => coverRef.current?.click()}>
          {coverPreview
            ? <img src={coverPreview} alt="Cover" />
            : <span>Click to upload cover image (optional)</span>}
        </div>
        <input ref={coverRef} type="file" accept="image/*" style={{ display:'none' }}
          onChange={(e) => pickFile(e, 'cover')} />

        <form className="hm-shop-form" onSubmit={handleSubmit}>
          {/* Logo */}
          <div className="hm-shop-logo-row">
            <div className="hm-shop-logo-pick" onClick={() => logoRef.current?.click()}>
              {logoPreview
                ? <img src={logoPreview} alt="Logo" />
                : <span>🏪<br/>Logo</span>}
            </div>
            <input ref={logoRef} type="file" accept="image/*" style={{ display:'none' }}
              onChange={(e) => pickFile(e, 'logo')} />
            <div>
              <p style={{ fontWeight:600 }}>Shop Logo</p>
              <p style={{ fontSize:13, color:'var(--hm-text-muted)' }}>
                Square image recommended (e.g. 400×400 px)
              </p>
            </div>
          </div>

          <div className="hm-form-group">
            <label className="hm-label">Shop Name *</label>
            <input className="hm-input" name="name" value={form.name} onChange={handleChange}
              placeholder="e.g. Alex Accessories" required />
          </div>

          <div className="hm-form-group">
            <label className="hm-label">Description</label>
            <textarea className="hm-textarea" name="description" value={form.description}
              onChange={handleChange} rows={3}
              placeholder="Tell customers what you sell…" />
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
            <div className="hm-form-group">
              <label className="hm-label">Phone</label>
              <input className="hm-input" name="phone" value={form.phone} onChange={handleChange}
                placeholder={TZ_PLACEHOLDERS.phone} />
            </div>
            <div className="hm-form-group">
              <label className="hm-label">City</label>
              <input className="hm-input" name="city" value={form.city} onChange={handleChange}
                placeholder="Dar es Salaam" />
            </div>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
            <div className="hm-form-group">
              <label className="hm-label">Address</label>
              <input className="hm-input" name="address" value={form.address} onChange={handleChange}
                placeholder={TZ_PLACEHOLDERS.shopAddress} />
            </div>
            <div className="hm-form-group">
              <label className="hm-label">Region</label>
              <select className="hm-select" name="region" value={form.region} onChange={handleChange}>
                {TZ_REGIONS.map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>
          </div>

          <button className="hm-btn hm-btn-primary" type="submit" disabled={saving}
            style={{ minHeight:46, marginTop:8 }}>
            {saving ? 'Saving…' : shop ? 'Update Shop' : 'Create Shop'}
          </button>

          {shop && (
            <a className="hm-btn hm-btn-ghost" href={`/shop/${shop.slug}`} target="_blank" rel="noreferrer"
              style={{ marginLeft:12 }}>
              View Public Shop ↗
            </a>
          )}
        </form>
      </div>
    </div>
  )
}
