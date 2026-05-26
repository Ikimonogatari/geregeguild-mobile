import { api } from './client';
import { CheckInResult } from './types';

export interface CheckInBody {
  poiId: string; lat: number; lng: number; accuracy: number; idemKey: string;
}

export const checkinApi = {
  do: (body: CheckInBody) => api.post<CheckInResult>('/api/checkin', body).then(r => r.data),
};
