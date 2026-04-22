import type {
	ImportStudentsResponse,
	StudentCreatePayload,
	UserSummary,
} from '../types'
import { buildRoleAwarePath } from '../utils/getPrefix'
import { api } from './api'

export const studentsService = {
	async getStudents() {
		const response = await api.get<{ content: UserSummary[] }>(
			buildRoleAwarePath('/students'),
		)
		return response.data.content
	},

	async createStudent(payload: StudentCreatePayload) {
		const response = await api.post<UserSummary>(
			buildRoleAwarePath('/students'),
			payload,
		)
		return response.data
	},

	async importStudents(file: File) {
		const formData = new FormData()
		formData.append('file', file)

		const response = await api.post<ImportStudentsResponse>(
			buildRoleAwarePath('/students/import'),
			formData,
			{
				headers: {
					'Content-Type': 'multipart/form-data',
				},
			},
		)

		return response.data
	},
}
