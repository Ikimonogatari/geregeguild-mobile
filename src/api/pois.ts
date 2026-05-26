import { api } from './client';
import { POI } from './types';
export const poisApi = { list: () => api.get<POI[]>('/api/pois').then(r => r.data) };
