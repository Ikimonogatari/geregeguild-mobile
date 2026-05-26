import { api } from './client';

export interface POIExperienceUser {
  id: string;
  username: string;
  rank: string;
  avatarUrl: string | null;
}

export interface POIExperience {
  id: string;
  text: string;
  createdAt: string;
  karmaAwarded: number;
  user: POIExperienceUser;
}

export interface CreateExperienceResult {
  id: string;
  text: string;
  createdAt: string;
  karmaAwarded: number;
  newTotalXp: number;
  level: number;
  rank: string;
  rankChanged: boolean;
  levelChanged: boolean;
}

export interface POIStats {
  visitCount: number;
  uniqueVisitors: number;
  experienceCount: number;
  topContributors: {
    id: string;
    username: string;
    rank: string;
    avatarUrl: string | null;
    karmaHere: number;
  }[];
  recentVisitors: {
    username: string;
    rank: string;
    avatarUrl: string | null;
    visitedAt: string;
  }[];
}

export const poiExperiencesApi = {
  list: (poiId: string) =>
    api.get<POIExperience[]>(`/api/pois/${poiId}/experiences`).then((r) => r.data),
  create: (poiId: string, text: string) =>
    api
      .post<CreateExperienceResult>(`/api/pois/${poiId}/experiences`, { text })
      .then((r) => r.data),
  stats: (poiId: string) =>
    api.get<POIStats>(`/api/pois/${poiId}/stats`).then((r) => r.data),
};
