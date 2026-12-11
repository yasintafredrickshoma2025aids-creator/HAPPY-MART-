import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { productApi } from '../../services/api.js'
import { formatTZS } from '../../utils/currency.js'
import './SellerPages.css'

export default function ManageProducts() {
  const [products, setProducts] = useState([])
  const [loading,  setLoading]  = useState(true)
  const [msg,      setMsg]      = useState('')
  const navigate = useNavigate()

  const load = () => {
    setLoading(true)
    productApi.getMy()
      .then(({ products }) => setProducts(products || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return
    try {
      await productApi.delete(id)
      setMsg(`"${name}" deleted.`)
      setProducts((p) => p.filter((x) => x._id !== id))
    } catch (err) {
      setMsg(err.message)
    }
  }

  const togglePublish = async (product) => {
    try {
      const fd = new FormData()
      fd.append('isPublished', !product.isPublished)
      const { product: updated } = await productApi.update(product._id, fd)
      setProducts((p) => p.map((x) => x._id === updated._id ? updated : x))
    } catch (err) {
      setMsg(err.message)
    }
  }

  if (loading) return <div className="hm-loading-center"><div className="hm-spinner" /></div>

  return (
    <div className="hm-seller-page hm-page">
      <div className="hm-container">
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24, flexWrap:'wrap', gap:12 }}>
          <div className="hm-page-heading" style={{ margin:0 }}>
            <h1>My Products</h1>
            <p>{products.length} product{products.length !== 1 ? 's' : ''}</p>
          </div>
          <Link className="hm-btn hm-btn-primary" to="/seller/products/add">+ Add Product</Link>
        </div>

        {msg && <div className="hm-alert hm-alert-info" style={{ marginBottom:16 }}>{msg}</div>}

        {products.length === 0 ? (
          <div className="hm-empty">
            <span className="hm-empty__icon">📦</span>
            <p className="hm-empty__title">No products yet</p>
            <p className="hm-empty__desc">Add your first product to start selling.</p>
            <Link className="hm-btn hm-btn-primary" to="/seller/products/add">Add Product</Link>
          </div>
        ) : (
          <div className="hm-table-wrapper">
            <table className="hm-table">
              <thead>
                <tr>
                  <th>Photo</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p._id}>
                    <td>
                      {p.images?.[0]?.url
                        ? <img src={p.images[0].url} alt={p.name} style={{ width:50, height:50, objectFit:'cover', borderRadius:6 }} />
                        : <span style={{ fontSize:24 }}>📦</span>}
                    </td>
                    <td style={{ fontWeight:600 }}>{p.name}</td>
                    <td>{p.category}</td>
                    <td style={{ color:'var(--hm-orange-dark)', fontWeight:600 }}>{formatTZS(p.price)}</td>
                    <td>{p.stock}</td>
                    <td>
                      <span className={`hm-badge ${p.isPublished ? 'hm-badge-green' : 'hm-badge-yellow'}`}>
                        {p.isPublished ? 'Published' : 'Hidden'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                        <button className="hm-btn hm-btn-ghost hm-btn-sm"
                          onClick={() => navigate(`/seller/products/add?edit=${p._id}`)}>Edit</button>
                        <button className="hm-btn hm-btn-ghost hm-btn-sm"
                          onClick={() => togglePublish(p)}>
                          {p.isPublished ? 'Hide' : 'Show'}
                        </button>
                        <button className="hm-btn hm-btn-danger hm-btn-sm"
                          onClick={() => handleDelete(p._id, p.name)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
