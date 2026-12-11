/**
 * Seller – Add / Edit Product
 * Uploads real images to Cloudinary and saves to MongoDB.
 */
import { useState, useRef, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { productApi } from '../../services/api.js'
import { PRODUCT_CATEGORIES } from '../../utils/tanzania.js'
import { parseTZS } from '../../utils/currency.js'
import './SellerPages.css'

export default function AddProduct() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const editId = searchParams.get('edit') // ?edit=productId for editing

  const [form, setForm] = useState({
    name: '', description: '', category: PRODUCT_CATEGORIES[0],
    price: '', stock: '', condition: 'new', discountPercent: '0',
  })
  const [images,   setImages]   = useState([])    // File objects
  const [previews, setPreviews] = useState([])    // blob URLs
  const [existingImages, setExistingImages] = useState([]) // existing cloudinary URLs (edit mode)
  const [saving,   setSaving]   = useState(false)
  const [msg,      setMsg]      = useState({ type:'', text:'' })
  const fileRef = useRef()

  useEffect(() => {
    if (!editId) return
    productApi.getById(editId).then(({ product }) => {
      setForm({
        name:            product.name            || '',
        description:     product.description     || '',
        category:        product.category        || PRODUCT_CATEGORIES[0],
        price:           String(product.price)   || '',
        stock:           String(product.stock)   || '',
        condition:       product.condition       || 'new',
        discountPercent: String(product.discountPercent || 0),
      })
      setExistingImages(product.images?.map((i) => i.url) || [])
    }).catch(() => {})
  }, [editId])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((p) => ({ ...p, [name]: value }))
  }

  const handleFiles = (e) => {
    const files = Array.from(e.target.files)
    if (!files.length) return
    const newPreviews = files.map((f) => URL.createObjectURL(f))
    setImages((p)   => [...p, ...files])
    setPreviews((p) => [...p, ...newPreviews])
    e.target.value = ''
  }

  const removeNew = (i) => {
    URL.revokeObjectURL(previews[i])
    setImages((p)   => p.filter((_, idx) => idx !== i))
    setPreviews((p) => p.filter((_, idx) => idx !== i))
  }

  const validate = () => {
    if (!form.name.trim())    return 'Product name is required.'
    if (!form.category)       return 'Category is required.'
    const price = parseTZS(form.price)
    if (isNaN(price))         return 'Enter a valid price (numbers only).'
    if (price < 0)            return 'Price cannot be negative.'
    if (!editId && images.length === 0 && existingImages.length === 0)
      return 'Upload at least one product image.'
    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const err = validate()
    if (err) { setMsg({ type:'error', text:err }); return }

    setSaving(true)
    setMsg({ type:'', text:'' })
    try {
      const fd = new FormData()
      fd.append('name',            form.name.trim())
      fd.append('description',     form.description.trim())
      fd.append('category',        form.category)
      fd.append('price',           parseTZS(form.price))
      fd.append('stock',           Number(form.stock) || 0)
      fd.append('condition',       form.condition)
      fd.append('discountPercent', Number(form.discountPercent) || 0)
      images.forEach((f) => fd.append('images', f))

      if (editId) {
        await productApi.update(editId, fd)
        setMsg({ type:'success', text:'Product updated successfully!' })
      } else {
        await productApi.create(fd)
        setMsg({ type:'success', text:'Product published! Redirecting to your products…' })
        setTimeout(() => navigate('/seller/products'), 1800)
      }
    } catch (err) {
      setMsg({ type:'error', text: err.message })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="hm-seller-page hm-page">
      <div className="hm-container" style={{ maxWidth: 760 }}>
        <div className="hm-page-heading">
          <h1>{editId ? 'Edit Product' : 'Add New Product'}</h1>
          <p>{editId ? 'Update your product details.' : 'Upload a photo and set your price in TSh.'}</p>
        </div>

        {msg.text && (
          <div className={`hm-alert hm-alert-${msg.type === 'error' ? 'error' : 'success'}`}
            style={{ marginBottom:20 }}>{msg.text}</div>
        )}

        <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:18 }}>

          {/* Images */}
          <div className="hm-form-group">
            <label className="hm-label">Product Photos *</label>
            <div className="hm-product-images-row">
              {existingImages.map((url, i) => (
                <img key={i} src={url} alt="" className="hm-product-img-thumb" />
              ))}
              {previews.map((url, i) => (
                <div key={i} style={{ position:'relative' }}>
                  <img src={url} alt="" className="hm-product-img-thumb" />
                  <button type="button" onClick={() => removeNew(i)}
                    style={{ position:'absolute', top:2, right:2, background:'rgba(0,0,0,0.6)', color:'#fff',
                      border:'none', borderRadius:'50%', width:20, height:20, cursor:'pointer', fontSize:12,
                      display:'flex', alignItems:'center', justifyContent:'center' }}>✕</button>
                </div>
              ))}
              <div className="hm-product-img-add" onClick={() => fileRef.current?.click()}>+</div>
            </div>
            <input ref={fileRef} type="file" accept="image/*" multiple style={{ display:'none' }}
              onChange={handleFiles} />
            <p style={{ fontSize:12, color:'var(--hm-text-muted)', marginTop:4 }}>
              Upload real product photos only. Max 5 images, 10 MB each.
            </p>
          </div>

          {/* Name */}
          <div className="hm-form-group">
            <label className="hm-label">Product Name *</label>
            <input className="hm-input" name="name" value={form.name} onChange={handleChange}
              placeholder="e.g. Leather Handbag" required />
          </div>

          {/* Description */}
          <div className="hm-form-group">
            <label className="hm-label">Description</label>
            <textarea className="hm-textarea" name="description" value={form.description}
              onChange={handleChange} rows={4}
              placeholder="Describe your product – material, size, color, usage…" />
          </div>

          {/* Category + Condition */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
            <div className="hm-form-group">
              <label className="hm-label">Category *</label>
              <select className="hm-select" name="category" value={form.category} onChange={handleChange}>
                {PRODUCT_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="hm-form-group">
              <label className="hm-label">Condition</label>
              <select className="hm-select" name="condition" value={form.condition} onChange={handleChange}>
                <option value="new">New</option>
                <option value="used">Used</option>
                <option value="refurbished">Refurbished</option>
              </select>
            </div>
          </div>

          {/* Price + Stock + Discount */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:16 }}>
            <div className="hm-form-group">
              <label className="hm-label">Price (TSh) *</label>
              <input className="hm-input" name="price" type="number" min="0" step="100"
                value={form.price} onChange={handleChange} placeholder="e.g. 25000" required />
            </div>
            <div className="hm-form-group">
              <label className="hm-label">Stock Quantity</label>
              <input className="hm-input" name="stock" type="number" min="0"
                value={form.stock} onChange={handleChange} placeholder="e.g. 10" />
            </div>
            <div className="hm-form-group">
              <label className="hm-label">Discount %</label>
              <input className="hm-input" name="discountPercent" type="number" min="0" max="100"
                value={form.discountPercent} onChange={handleChange} placeholder="0" />
            </div>
          </div>

          <div style={{ display:'flex', gap:12, marginTop:4 }}>
            <button className="hm-btn hm-btn-primary" type="submit" disabled={saving}
              style={{ minHeight:46, flex:1 }}>
              {saving ? 'Uploading & saving…' : editId ? 'Update Product' : 'Publish Product'}
            </button>
            <button className="hm-btn hm-btn-ghost" type="button"
              onClick={() => navigate('/seller/products')}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
