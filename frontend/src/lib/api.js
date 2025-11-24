const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.status = status
    this.name = 'ApiError'
  }
}

async function fetchApi(endpoint, options = {}) {
  const token = localStorage.getItem('sb-access-token') || localStorage.getItem('token')
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  }

  if (token && !options.skipAuth) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  })

  const data = await response.json()

  if (!response.ok) {
    throw new ApiError(data.error || 'Something went wrong', response.status)
  }

  return data
}

// Auth (server endpoints kept for transitional flows like password reset)
export const auth = {
  signup: (data) => fetchApi('/api/auth/signup', {
    method: 'POST',
    body: JSON.stringify(data),
    skipAuth: true,
  }),
  login: (data) => fetchApi('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(data),
    skipAuth: true,
  }),
  forgotPassword: (email) => fetchApi('/api/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify({ email }),
    skipAuth: true,
  }),
}

// Questions
export const questions = {
  list: () => fetchApi('/api/questions'),
  create: (data) => fetchApi('/api/questions', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id, data) => fetchApi(`/api/questions/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  delete: (id) => fetchApi(`/api/questions/${id}`, {
    method: 'DELETE',
  }),
}

// Feedback
export const feedback = {
  list: () => fetchApi('/api/feedback'),
}

// Settings
export const settings = {
  get: () => fetchApi('/api/settings'),
  update: (data) => fetchApi('/api/settings', {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
}

// Domains
export const domains = {
  get: () => fetchApi('/api/domains'),
  update: (data) => fetchApi('/api/domains', {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
}

// API Key
export const apiKey = {
  get: () => fetchApi('/api/apikey'),
  regenerate: () => fetchApi('/api/apikey/regenerate', {
    method: 'POST',
  }),
}

// User Profile
export const user = {
  getProfile: () => fetchApi('/api/user/profile'),
  updateProfile: (data) => fetchApi('/api/user/profile', {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  changePassword: (data) => fetchApi('/api/user/password', {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
}

// Usage & Plan
export const usage = {
  get: () => fetchApi('/api/usage'),
}

// Billing
export const billing = {
  createCheckout: ({ plan, interval }) =>
    fetchApi('/api/billing/checkout', {
      method: 'POST',
      body: JSON.stringify({ plan, interval }),
    }),
}

// Health
export const health = {
  check: () => fetchApi('/api/health', { skipAuth: true }),
}

// Support Tickets
export const supportTickets = {
  create: (data) => fetchApi('/api/support-tickets', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
}

export { ApiError }

