import * as SecureStore from 'expo-secure-store';
const KEY = 'gerege.jwt';
export const storage = {
  getToken: () => SecureStore.getItemAsync(KEY),
  setToken: (t: string) => SecureStore.setItemAsync(KEY, t),
  clear:    () => SecureStore.deleteItemAsync(KEY),
};
