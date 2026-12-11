/**
 * HappyMart API service
 * All backend calls go through this file.
 * Token is read from localStorage key "hm_token" (set by AuthContext).
 */

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
).replace(/\/+$/, '')

async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem('hm_token')
  const headers = { ...options.headers }

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json'
  }
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  let response
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    })
  } catch (error) {
    const reason = error instanceof Error ? ` (${error.message})` : ''
    throw new Error(
      `Unable to connect to the HappyMart API at ${API_BASE_URL}${reason}`,
      { cause: error }
    )
  }

  const result = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(
      result.message || result.msg || `Request failed: ${response.status}`
    )
  }

  return result
}

function getResponseData(result) {
  if (!result || typeof result !== 'object' || !('data' in result)) {
    throw new Error('The API response is missing its data field.')
  }
  return result.data
}

/* ---- Auth ---- */
export const authApi = {
  register: (credentials) =>
    getResponseData(
      apiRequest('/auth/register', {
        method: 'POST',
        body: JSON.stringify(credentials),
      })
    ),

  login: (credentials) =>
    getResponseData(
      apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
      })
    ),

  me: () =>
    getResponseData(apiRequest('/auth/me')),
}

/* ---- File upload ---- */
export const uploadApi = {
  uploadImage: (file) => {
    const formData = new FormData()
    formData.append('file', file)
    return getResponseData(
      apiRequest('/uploads', { method: 'POST', body: formData })
    )
  },
}

/* ---- Tasks (legacy – preserved) ---- */
export const taskApi = {
  getAll: async () => {
    const tasks = getResponseData(await apiRequest('/tasks'))
    if (!Array.isArray(tasks)) throw new Error('Task API response is not an array.')
    return tasks
  },

  create: (task) =>
    getResponseData(
      apiRequest('/tasks', { method: 'POST', body: JSON.stringify(task) })
    ),

  update: (id, task) =>
    getResponseData(
      apiRequest(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(task) })
    ),

  remove: (id) =>
    apiRequest(`/tasks/${id}`, { method: 'DELETE' }),
}

/* ---- Shops (Stage 3) ---- */
export const shopApi = {
  create: (data) =>
    getResponseData(
      apiRequest('/shops', { method: 'POST', body: JSON.stringify(data) })
    ),

  getAll: () =>
    getResponseData(apiRequest('/shops')),

  getBySlug: (slug) =>
    getResponseData(apiRequest(`/shops/${slug}`)),

  update: (id, data) =>
    getResponseData(
      apiRequest(`/shops/${id}`, { method: 'PUT', body: JSON.stringify(data) })
    ),

  delete: (id) =>
    apiRequest(`/shops/${id}`, { method: 'DELETE' }),
}

/* ---- Products (Stage 4) ---- */
export const productApi = {
  getAll: (params = {}) => {
    const qs = new URLSearchParams(params).toString()
    return getResponseData(apiRequest(`/products${qs ? `?${qs}` : ''}`))
  },

  getById: (id) =>
    getResponseData(apiRequest(`/products/${id}`)),

  create: (formData) =>
    getResponseData(
      apiRequest('/products', { method: 'POST', body: formData })
    ),

  update: (id, formData) =>
    getResponseData(
      apiRequest(`/products/${id}`, { method: 'PUT', body: formData })
    ),

  delete: (id) =>
    apiRequest(`/products/${id}`, { method: 'DELETE' }),
}

/* ---- Orders (Stage 6) ---- */
export const orderApi = {
  create: (data) =>
    getResponseData(
      apiRequest('/orders', { method: 'POST', body: JSON.stringify(data) })
    ),

  getMyOrders: () =>
    getResponseData(apiRequest('/orders/my')),

  getSellerOrders: () =>
    getResponseData(apiRequest('/orders/seller')),

  updateStatus: (id, status) =>
    getResponseData(
      apiRequest(`/orders/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      })
    ),
}
