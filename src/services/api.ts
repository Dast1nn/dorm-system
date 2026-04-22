import axios from 'axios'
import {
	AUTH_LOGOUT_EVENT,
	clearAuthStorage,
	getStoredToken,
} from '../utils/storage'

export const api = axios.create({
	baseURL: '/api',
	headers: {
		Accept: 'application/json',
	},
})

api.interceptors.request.use(config => {
	const token = getStoredToken()

	if (token) {
		config.headers.Authorization = `Bearer ${token}`
	}

	return config
})

api.interceptors.response.use(
	response => response,
	error => {
		if (error.response?.status === 401) {
			clearAuthStorage()

			if (typeof window !== 'undefined') {
				window.dispatchEvent(new Event(AUTH_LOGOUT_EVENT))
			}
		}

		return Promise.reject(error)
	},
)
