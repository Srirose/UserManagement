import axios from 'axios'

const api = axios.create({
  baseURL: '/api',            // Vite proxy -> http://localhost:5000/api
  withCredentials: true      // needed if backend sets httpOnly refresh cookie
})

// request interceptor to attach access token if present in memory
export function attachTokenToHeaders(token) {
  if (token) api.defaults.headers.common['Authorization'] = `Bearer ${token}`
  else delete api.defaults.headers.common['Authorization']
}

export default api
