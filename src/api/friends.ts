import { api } from './client';
import { Friend, InviteLink } from './types';

export const friendsApi = {
  list:        () => api.get<Friend[]>('/api/friends').then(r => r.data),
  request:     (username: string) => api.post('/api/friends/request', { username }).then(r => r.data),
  accept:      (id: string) => api.post(`/api/friends/${id}/accept`).then(r => r.data),
  remove:      (id: string) => api.delete(`/api/friends/${id}`).then(r => r.data),
  inviteLink:  () => api.post<InviteLink>('/api/friends/invite-link').then(r => r.data),
  acceptLink:  (token: string) => api.post('/api/friends/accept-link', { token }).then(r => r.data),
};
