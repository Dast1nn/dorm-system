import type {
	MealSlot,
	MealSlotBatchPayload,
	MealSlotUpdatePayload,
	MealType,
} from '../types'
import { buildRoleAwarePath } from '../utils/getPrefix'
import { api } from './api'

export const mealSlotsService = {
	async createBatchSlots(payload: MealSlotBatchPayload) {
		const response = await api.post<MealSlot[]>(
			buildRoleAwarePath('/meal-slots/batches'),
			payload,
		)
		return response.data
	},

	async getSlotsByDate(slotDate: string, mealType: MealType) {
		// Указываем, что ждем объект с массивом content
		const response = await api.get<{ content: MealSlot[] }>(
			buildRoleAwarePath('/meal-slots'),
			{
				params: {
					slotDate,
					mealType,
				},
			},
		)
		// Возвращаем именно массив, чтобы таблица SimpleTable могла его отрендерить
		return response.data.content
	},

	async updateSlot(slotId: string, payload: MealSlotUpdatePayload) {
		const response = await api.patch<MealSlot>(
			buildRoleAwarePath(`/meal-slots/${slotId}`),
			payload,
		)
		return response.data
	},
}
