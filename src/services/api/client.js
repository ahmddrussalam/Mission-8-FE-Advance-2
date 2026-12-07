import axios from 'axios'

// Satu instance axios untuk semua request.
// URL dasar diambil dari .env supaya tidak di-hardcode.
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

// Interceptor request: tempat pasang header (mis. token) dan logging
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  if (import.meta.env.DEV) console.info(`[API] ${config.method?.toUpperCase()} ${config.url}`)
  return config
})

// Interceptor response: ambil data langsung, ubah error jadi pesan yang mudah dibaca
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    let message = 'Terjadi kesalahan. Coba lagi.'
    if (error.code === 'ECONNABORTED') message = 'Server terlalu lama merespons.'
    else if (!error.response) message = 'Tidak bisa terhubung ke server. Cek koneksi internet.'
    else if (error.response.status === 404) message = 'Data tidak ditemukan.'
    else if (error.response.status >= 500) message = 'Server sedang bermasalah.'
    if (import.meta.env.DEV) console.error('[API]', error)
    return Promise.reject(new Error(message))
  },
)

export default apiClient
