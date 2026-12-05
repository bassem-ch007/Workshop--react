import axios from 'axios'

// Use Vite's same-origin development proxy by default.
// VITE_API_URL can still override this for a separately hosted backend.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api/mern',
  timeout: 12000
})

export default api
