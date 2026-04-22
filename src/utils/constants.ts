import type { Block, DormRegistrationMealOption, Gender, MealType } from '../types';

export const MEAL_TYPES: MealType[] = ['BREAKFAST', 'LUNCH', 'DINNER'];
export const GENDERS: Gender[] = ['MALE', 'FEMALE'];
export const BLOCKS: Block[] = ['A', 'B', 'C', 'D'];

export const createDefaultMealOptions = (): DormRegistrationMealOption[] =>
  MEAL_TYPES.map((mealType) => ({
    mealType,
    available: false,
    includedInPrice: false,
  }));

export const getTodayDateInputValue = () => new Date().toISOString().split('T')[0];
