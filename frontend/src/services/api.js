import axios from 'axios'

const API_BASE_URL = 'http://localhost:8080/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// JWT 토큰을 요청 헤더에 자동으로 추가하는 인터셉터
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 응답 인터셉터: 401 에러 시 토큰 제거 및 로그인 페이지로 리다이렉트
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('loggedIn')
      localStorage.removeItem('userEmail')
      localStorage.removeItem('userName')
      // 로그인 페이지로 리다이렉트 (필요시)
      // window.location.href = '/'
    }
    return Promise.reject(error)
  }
)

export const recallApi = {
  search: (searchRequest) => api.post('/recalls/search', searchRequest),
  getSummary: () => api.get('/recalls/summary'),
}

export const brandApi = {
  getAll: () => api.get('/brands'),
}

export const modelApi = {
  getByBrand: (brandName) => api.get(`/models/by-brand?brandName=${encodeURIComponent(brandName)}`),
}

export const keywordApi = {
  getAll: () => api.get('/keywords'),
  getAllWithDesc: () => api.get('/keywords/with-desc'),
}

export const newsApi = {
  getNews: (query = '자동차 리콜') => api.get(`/news?query=${encodeURIComponent(query)}`),
}

export const authApi = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  signup: (signupData) => api.post('/auth/signup', signupData),
}

export default api

