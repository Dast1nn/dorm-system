import type {
	AdminUpdatePayload,
	PaginatedResponse,
	UserSummary,
} from '../types'
import { buildRoleAwarePath } from '../utils/getPrefix'
import { api } from './api'

export const adminsService = {
	async getAdmins() {
		// Указываем реальный тип ответа (PaginatedResponse)
		const response = await api.get<PaginatedResponse<UserSummary>>(
			buildRoleAwarePath('/admins'),
		)

		// Возвращаем только сам массив, чтобы компонентам было удобно с ним работать
		return response.data.content
	},

	async updateAdmin(adminId: string, payload: AdminUpdatePayload) {
		const response = await api.put<UserSummary>(
			buildRoleAwarePath(`/admins/${adminId}`),
			payload,
		)
		return response.data
	},
}
