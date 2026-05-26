import axios from 'axios';
import Constants from 'expo-constants';
import { storage } from '../lib/storage';

// Default to the dev machine's LAN IP (derived from Expo's hostUri) + backend port 4000.
// This makes the app work out of the box for both simulators and physical devices on the same LAN
// without anyone needing to set EXPO_PUBLIC_API_URL.
function deriveDevApiUrl(): string {
  const hostUri =
    (Constants.expoConfig as any)?.hostUri ??
    (Constants as any).manifest2?.extra?.expoGo?.developer?.host ??
    (Constants as any).manifest?.hostUri ??
    '';
  if (typeof hostUri === 'string' && hostUri.includes(':')) {
    const host = hostUri.split(':')[0];
    return `http://${host}:4000`;
  }
  return 'http://localhost:4000';
}

export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL?.trim() || deriveDevApiUrl();

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10_000,
});

api.interceptors.request.use(async (cfg) => {
  const t = await storage.getToken();
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});

// Surface network errors with a usable message instead of axios's cryptic default
api.interceptors.response.use(
  (r) => r,
  (error) => {
    if (!error.response) {
      const friendly = new Error(
        `Cannot reach the server at ${API_BASE_URL}. Check that the backend is running on port 4000 and that your device is on the same network.`,
      );
      (friendly as any).isNetworkError = true;
      return Promise.reject(friendly);
    }
    return Promise.reject(error);
  },
);
