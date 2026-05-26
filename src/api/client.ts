import axios from 'axios';
import { storage } from '../lib/storage';

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000',
  timeout: 10_000,
});

api.interceptors.request.use(async (cfg) => {
  const t = await storage.getToken();
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});
