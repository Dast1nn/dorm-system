import type {
	MealRegistrationRule,
	MealRegistrationRulePayload,
} from '../types'
import { buildRoleAwarePath } from '../utils/getPrefix'
import { api } from './api'

export const mealRulesService = {
	async getRulesByDate(registrationDate: string) {
		// 1. Добавляем тип { content: MealRegistrationRule[] }
		const response = await api.get<{ content: MealRegistrationRule[] }>(
			buildRoleAwarePath('/meal-registration-rules'),
			{
				params: {
					registrationDate,
				},
			},
		)
		// 2. Возвращаем именно массив!
		return response.data.content
	},

	async toggleMeal(payload: MealRegistrationRulePayload) {
		const response = await api.put<MealRegistrationRule>(
			buildRoleAwarePath('/meal-registration-rules'),
			payload,
		)
		return response.data
	},
}
