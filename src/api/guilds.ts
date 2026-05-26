import { api } from './client';
import { Guild, GuildDetail } from './types';

export const guildsApi = {
  list:   () => api.get<Guild[]>('/api/guilds').then(r => r.data),
  get:    (id: string) => api.get<GuildDetail>(`/api/guilds/${id}`).then(r => r.data),
  create: (b: { name: string; tag: string; motto?: string }) =>
    api.post<Guild>('/api/guilds', b).then(r => r.data),
  join:   (id: string) => api.post(`/api/guilds/${id}/join`).then(r => r.data),
  leave:  (id: string) => api.post(`/api/guilds/${id}/leave`).then(r => r.data),
};
