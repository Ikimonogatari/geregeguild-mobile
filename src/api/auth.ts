import { api } from './client';
import { AuthResult } from './types';
export const auth = {
  login:    (username: string, password: string) => api.post<AuthResult>('/auth/login', { username, password }).then(r => r.data),
  register: (username: string, password: string) => api.post<AuthResult>('/auth/register', { username, password }).then(r => r.data),
};
