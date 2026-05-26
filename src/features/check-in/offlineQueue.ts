import AsyncStorage from '@react-native-async-storage/async-storage';
import { CheckInBody } from '../../api/checkin';

const KEY = 'gerege.checkin.queue';

export interface QueuedCheckIn extends CheckInBody {
  enqueuedAt: number;
}

export const offlineQueue = {
  async list(): Promise<QueuedCheckIn[]> {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return [];
    try { return JSON.parse(raw); } catch { return []; }
  },

  async push(body: CheckInBody): Promise<void> {
    const list = await this.list();
    list.push({ ...body, enqueuedAt: Date.now() });
    await AsyncStorage.setItem(KEY, JSON.stringify(list));
  },

  async drop(idemKey: string): Promise<void> {
    const list = await this.list();
    const next = list.filter(q => q.idemKey !== idemKey);
    await AsyncStorage.setItem(KEY, JSON.stringify(next));
  },

  async clear(): Promise<void> {
    await AsyncStorage.removeItem(KEY);
  },
};
