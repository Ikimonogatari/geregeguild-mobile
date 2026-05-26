import { api } from './client';

export interface Season {
  id: number;
  startsAt: string;
  endsAt: string;
  closed: boolean;
}

export interface SeasonLastResult {
  seasonId: number;
  position: number;
  xp: number;
  acked: boolean;
}

export const seasonApi = {
  current:    () => api.get<Season>('/api/season/current').then(r => r.data),
  lastResult: () => api.get<SeasonLastResult | null>('/api/season/last-result-for-me').then(r => r.data),
  ack:        (id: number) => api.post(`/api/season/ack/${id}`).then(r => r.data),
};
