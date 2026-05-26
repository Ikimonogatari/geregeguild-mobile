import { api } from './client';

export interface BadgeDto {
  id: string;
  code: string;
  name: string;
  description: string;
  tier: 'bronze' | 'silver' | 'gold' | 'legendary';
  category: string;
  iconKey: string;
  earned: boolean;
}

export const badgesApi = {
  list: () => api.get<BadgeDto[]>('/api/badges').then(r => r.data),
};
