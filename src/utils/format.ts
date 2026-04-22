import type { AuthUser, MealType, UserSummary } from '../types';
import { getRoleLabel } from './roles';

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

const dateTimeFormatter = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

export const getFullName = (user: Pick<AuthUser | UserSummary, 'name' | 'surname'>) =>
  `${user.name} ${user.surname}`.trim();

export const formatDate = (value: string) => {
  if (!value) {
    return 'N/A';
  }

  return dateFormatter.format(new Date(value));
};

export const formatDateTime = (value: string) => {
  if (!value) {
    return 'N/A';
  }

  return dateTimeFormatter.format(new Date(value));
};

export const formatMealType = (mealType: MealType) =>
  mealType.charAt(0) + mealType.slice(1).toLowerCase();

export const formatGender = (value: string | null | undefined) =>
  value ? value.charAt(0) + value.slice(1).toLowerCase() : 'N/A';

export const formatTimeRange = (startTime: string, endTime: string) => `${startTime} - ${endTime}`;

export const formatUserRole = getRoleLabel;
