import type { DormRegistrationSettings, DormRegistrationSettingsPayload } from '../types';
import { buildRoleAwarePath } from '../utils/getPrefix';
import { api } from './api';

export const registrationSettingsService = {
  async getSettings() {
    const response = await api.get<DormRegistrationSettings | null>(buildRoleAwarePath('/dorm-registration-settings'));
    return response.data;
  },

  async updateSettings(payload: DormRegistrationSettingsPayload) {
    const response = await api.put<DormRegistrationSettings>(buildRoleAwarePath('/dorm-registration-settings'), payload);
    return response.data;
  },
};
