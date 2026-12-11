import { useState, useEffect } from 'react'
import { adminApi } from '../../services/api.js'
import { formatTZS } from '../../utils/currency.js'
import './AdminPages.css'

const STATUS_COLORS = {
  pending:'hm-badge-yellow', confirmed:'hm-badge-blue', processing:'hm-badge-blue',
  shipped:'hm-badge-orange', delivered:'hm-badge-green', cancelled:'hm-badge-red',
}

export default function AdminDashboard() {
  const [data,    setData]    = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState('')
  const [users,   setUsers]   = useState([])
  const [userTab, setUserTab] = useState('')

  useEffect(() => {
    adminApi.getDashboard()
      .then((d) => setData(d))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const loadUsers = async (role) => {
    setUserTab(role)
    adminApi.getUsers(role ? { role } : {})
      .then(({ users }) => setUsers(users || []))
      .catch(() => {})
  }

  const toggleUser = async (id) => {
    await adminApi.toggleUser(id)
    loadUsers(userTab)
  }

  if (loading) return <div className="hm-loading-center"><div className="hm-spinner" /></div>
  if (error)   return <div className="hm-alert hm-alert-error" style={{ margin:40 }}>{error}</div>
  const { stats, recentOrders } = data

  return (
    <div className="hm-admin-page hm-page">
      <div className="hm-container">
        <div className="hm-page-heading">
          <h1>Admin Dashboard</h1>
          <p>Platform overview for HappyMart Tanzania.</p>
        </div>

        {/* Stats */}
        <div className="hm-stats-grid">
          {[
            { label:'Total Users',    value: stats.totalUsers,     icon:'👥' },
            { label:'Sellers',        value: stats.totalSellers,   icon:'🏪' },
            { label:'Customers',      value: stats.totalCustomers, icon:'🛍️' },
            { label:'Products',       value: stats.totalProducts,  icon:'📦' },
            { label:'Orders',         value: stats.totalOrders,    icon:'📋' },
            { label:'Total Revenue',  value: formatTZS(stats.totalRevenue), icon:'💰' },
          ].map(({ label, value, icon }) => (
            <div key={label} className="hm-stat-card">
              <div className="hm-stat-card__label">{icon} {label}</div>
              <div className="hm-stat-card__value">{value}</div>
            </div>
          ))}
        </div>

        {/* Recent orders */}
        <h2 style={{ fontSize:18, fontWeight:700, margin:'28px 0 16px' }}>Recent Orders</h2>
        {recentOrders.length === 0 ? (
          <p style={{ color:'var(--hm-text-muted)' }}>No orders yet.</p>
        ) : (
          <div className="hm-table-wrapper">
            <table className="hm-table">
              <thead>
                <tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th><th>Date</th></tr>
              </thead>
              <tbody>
                {recentOrders.map((o) => (
                  <tr key={o._id}>
                    <td>#{o._id.slice(-6).toUpperCase()}</td>
                    <td>{o.customer?.name || 'N/A'}</td>
                    <td style={{ fontWeight:600 }}>{formatTZS(o.total)}</td>
                    <td><span className={`hm-badge ${STATUS_COLORS[o.status] || 'hm-badge-yellow'}`}>{o.status}</span></td>
                    <td>{new Date(o.createdAt).toLocaleDateString('en-TZ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* User management */}
        <h2 style={{ fontSize:18, fontWeight:700, margin:'28px 0 16px' }}>User Management</h2>
        <div style={{ display:'flex', gap:8, marginBottom:16, flexWrap:'wrap' }}>
          {[['', 'All Users'], ['customer', 'Customers'], ['seller', 'Sellers']].map(([role, label]) => (
            <button key={label} className={`hm-btn hm-btn-sm ${userTab === role ? 'hm-btn-primary' : 'hm-btn-ghost'}`}
              onClick={() => loadUsers(role)}>{label}</button>
          ))}
        </div>

        {users.length > 0 && (
          <div className="hm-table-wrapper">
            <table className="hm-table">
              <thead>
                <tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td><span className="hm-badge hm-badge-blue">{u.role}</span></td>
                    <td>
                      <span className={`hm-badge ${u.isActive ? 'hm-badge-green' : 'hm-badge-red'}`}>
                        {u.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>
                      {u.role !== 'admin' && (
                        <button className="hm-btn hm-btn-ghost hm-btn-sm" onClick={() => toggleUser(u._id)}>
                          {u.isActive ? 'Deactivate' : 'Activate'}
                        </button>
                      )}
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
