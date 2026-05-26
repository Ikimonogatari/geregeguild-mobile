import { api } from './client';

export interface BoardEntry {
  id: string;
  username: string;
  xp: number;
  rank: string;
  level: number;
  avatarUrl?: string | null;
}

export const leaderboardApi = {
  get: (scope: string, window: string) =>
    api.get<BoardEntry[]>(`/api/leaderboard?scope=${scope}&window=${window}`).then(r => r.data),
};
