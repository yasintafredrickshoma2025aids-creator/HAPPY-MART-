/**
 * HappyMart API service
 *
 * Uses the browser's built-in fetch() instead of axios.
 * This avoids the axios platform-detection bug (v1.22.0 loads the
 * Node.js HTTP adapter in a Vite browser build, causing "Network Error").
 *
 * Token key: "hm_token"  (written by AuthContext)
 */

const BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/+$/, '')

/* ------------------------------------------------------------------ */
/*  Core request helper                                                 */
/* ------------------------------------------------------------------ */
async function request(method, endpoint, body = null) {
  const token = localStorage.getItem('hm_token')

  const headers = {}
  if (token) headers['Authorization'] = `Bearer ${token}`

  // Only set Content-Type for JSON bodies — not for FormData (file uploads)
  const isFormData = body instanceof FormData
  if (body && !isFormData) headers['Content-Type'] = 'application/json'

  let response
  try {
    response = await fetch(`${BASE}${endpoint}`, {
      method,
      headers,
      body: body
        ? isFormData
          ? body
          : JSON.stringify(body)
        : undefined,
    })
  } catch (err) {
    // Network-level failure (server down, CORS preflight blocked, etc.)
    throw new Error(`Cannot reach the HappyMart server. Is the backend running? (${err.message})`)
  }

  // Parse JSON response
  let result
  try {
    result = await response.json()
  } catch {
    result = {}
  }

  if (!response.ok) {
    throw new Error(result?.message || `Request failed (${response.status})`)
  }

  return result
}

/* Convenience wrappers */
const get    = (url)        => request('GET',    url)
const post   = (url, body)  => request('POST',   url, body)
const put    = (url, body)  => request('PUT',    url, body)
const patch  = (url, body)  => request('PATCH',  url, body)
const del    = (url)        => request('DELETE', url)

/* Returns res.data  (all backend responses wrap their payload in { data: … }) */
const d = (promise) => promise.then((r) => r.data)

/* ------------------------------------------------------------------ */
/*  Auth                                                                */
/* ------------------------------------------------------------------ */
export const authApi = {
  register        : (body) => d(post('/auth/register', body)),
  login           : (body) => d(post('/auth/login', body)),
  me              : ()     => d(get('/auth/me')),
  updateProfile   : (body) => d(patch('/auth/profile', body)),
  changePassword  : (body) => d(patch('/auth/change-password', body)),
}

/* ------------------------------------------------------------------ */
/*  Shops                                                               */
/* ------------------------------------------------------------------ */
export const shopApi = {
  getAll    : ()             => d(get('/shops')),
  getMyShop : ()             => d(get('/shops/my')),
  getBySlug : (slug)         => d(get(`/shops/${slug}`)),
  create    : (formData)     => d(post('/shops', formData)),
  update    : (id, formData) => d(put(`/shops/${id}`, formData)),
}

/* ------------------------------------------------------------------ */
/*  Products                                                            */
/* ------------------------------------------------------------------ */
export const productApi = {
  getAll  : (params = {}) => {
    const qs = new URLSearchParams(params).toString()
    return d(get(`/products${qs ? `?${qs}` : ''}`))
  },
  getById : (id)          => d(get(`/products/${id}`)),
  getMy   : ()            => d(get('/products/my')),
  create  : (formData)    => d(post('/products', formData)),
  update  : (id, formData)=> d(put(`/products/${id}`, formData)),
  delete  : (id)          => del(`/products/${id}`),
}

/* ------------------------------------------------------------------ */
/*  Orders                                                              */
/* ------------------------------------------------------------------ */
export const orderApi = {
  create          : (body)            => d(post('/orders', body)),
  getMyOrders     : ()                => d(get('/orders/my')),
  getSellerOrders : ()                => d(get('/orders/seller')),
  getById         : (id)              => d(get(`/orders/${id}`)),
  updateStatus    : (id, status, note)=> d(patch(`/orders/${id}/status`, { status, note })),
}

/* ------------------------------------------------------------------ */
/*  Admin                                                               */
/* ------------------------------------------------------------------ */
export const adminApi = {
  getDashboard : ()            => d(get('/admin/dashboard')),
  getUsers     : (params = {}) => {
    const qs = new URLSearchParams(params).toString()
    return d(get(`/admin/users${qs ? `?${qs}` : ''}`))
  },
  toggleUser   : (id)          => d(patch(`/admin/users/${id}/toggle`)),
  getOrders    : (params = {}) => {
    const qs = new URLSearchParams(params).toString()
    return d(get(`/admin/orders${qs ? `?${qs}` : ''}`))
  },
}

/* ------------------------------------------------------------------ */
/*  Tasks (legacy – preserved)                                          */
/* ------------------------------------------------------------------ */
export const taskApi = {
  getAll : ()         => d(get('/tasks')),
  create : (task)     => d(post('/tasks', task)),
  update : (id, task) => d(put(`/tasks/${id}`, task)),
  remove : (id)       => del(`/tasks/${id}`),
}
