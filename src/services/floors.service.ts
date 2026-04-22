import type { Floor } from '../types'
import { buildRoleAwarePath } from '../utils/getPrefix'
import { api } from './api'

export const floorsService = {
	async getFloors() {
		// Указываем, что ждем объект, у которого есть поле content с массивом Floor[]
		const response = await api.get<{ content: Floor[] }>(
			buildRoleAwarePath('/floors'),
		)

		// Возвращаем именно массив, чтобы страница этажей не ломалась
		return response.data.content
	},

	async toggleActive(floorId: string, active: boolean) {
		const response = await api.patch<Floor>(
			buildRoleAwarePath(`/floors/${floorId}`),
			{ active },
		)
		return response.data
	},
}
