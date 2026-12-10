import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const authAPI = {
  login: (email, password) => api.post('/api/auth/login', { email, password }),
  register: (data) => api.post('/api/auth/register', data),
  me: () => api.get('/api/auth/me'),
  updateProfile: (data) => api.patch('/api/auth/me', data),
}

export const analysisAPI = {
  analyze: (players) => api.post('/api/analysis/analyze', { players }),
  getHistory: (page = 1, pageSize = 10) => api.get('/api/analysis/history', { params: { page, page_size: pageSize } }),
  getById: (id) => api.get(`/api/analysis/history/${id}`),
  delete: (id) => api.delete(`/api/analysis/history/${id}`),
}

export default api