import { api } from './client';
import { Profile } from './types';
export const profileApi = { me: () => api.get<Profile>('/api/profile').then(r => r.data) };
