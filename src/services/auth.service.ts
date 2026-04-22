import type {
	AuthUser,
	ChangePasswordPayload,
	LoginCredentials,
	LoginResponse,
} from '../types'
import { api } from './api'

const extractToken = (payload: unknown, authorizationHeader?: string) => {
	if (typeof payload === 'string' && payload) {
		return payload
	}

	if (payload && typeof payload === 'object') {
		const record = payload as Record<string, unknown>
		const token =
			record.token ?? record.accessToken ?? record.jwt ?? record.idToken

		if (typeof token === 'string' && token) {
			return token
		}
	}

	if (authorizationHeader?.startsWith('Bearer ')) {
		return authorizationHeader.replace('Bearer ', '')
	}

	throw new Error(
		'Login succeeded, but no JWT token was returned from /auth/login.',
	)
}

export const authService = {
	async login(credentials: LoginCredentials): Promise<LoginResponse> {
		const response = await api.post('/auth/login', credentials)
		const token = extractToken(
			response.data,
			response.headers.authorization as string | undefined,
		)

		return { token }
	},

	async fetchCurrentUser(): Promise<AuthUser> {
		const response = await api.get<AuthUser>('/auth/me')
		return response.data
	},
	async changePassword(payload: ChangePasswordPayload) {
		const response = await api.post<{ message: string }>(
			'/auth/change-password',
			payload,
		)
		return response.data
	},
}
