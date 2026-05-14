import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || '/api/v1'

const ACCESS_KEY = 'uwi_access_token'
const REFRESH_KEY = 'uwi_refresh_token'

export function setTokens(access: string, refresh?: string) {
    localStorage.setItem(ACCESS_KEY, access)
    if (refresh) localStorage.setItem(REFRESH_KEY, refresh)
}

export function clearTokens() {
    localStorage.removeItem(ACCESS_KEY)
    localStorage.removeItem(REFRESH_KEY)
}

export function logout() {
    clearTokens()
}

export function getAccessToken() {
    return localStorage.getItem(ACCESS_KEY)
}

export function getRefreshToken() {
    return localStorage.getItem(REFRESH_KEY)
}

export const api = axios.create({
    baseURL: API_BASE,
    headers: { Accept: 'application/json' },
})

export function getWebSocketUrl(path: string) {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`
    const configuredBase = import.meta.env.VITE_API_BASE

    if (configuredBase) {
        return `${configuredBase.replace(/^http/, 'ws')}${normalizedPath}`
    }

    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
    return `${protocol}//${window.location.host}/api/v1${normalizedPath}`
}

api.interceptors.request.use((config) => {
    const token = getAccessToken()
    if (token && config.headers) config.headers['Authorization'] = `Bearer ${token}`
    return config
})

// Response interceptor: attempt refresh on 401
api.interceptors.response.use(
    res => res,
    async err => {
        const original = err.config
        if (err.response && err.response.status === 401 && !original._retry) {
            original._retry = true
            const refresh = getRefreshToken()
            if (!refresh) return Promise.reject(err)
            try {
                const res = await axios.post(`${API_BASE}/auth/refresh`, { refresh_token: refresh })
                const { access_token, refresh_token } = res.data
                setTokens(access_token, refresh_token)
                original.headers['Authorization'] = `Bearer ${access_token}`
                return api(original)
            } catch (e) {
                clearTokens()
                return Promise.reject(e)
            }
        }
        return Promise.reject(err)
    }
)
