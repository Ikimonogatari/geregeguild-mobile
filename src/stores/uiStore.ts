import { create } from 'zustand';
import { CheckInResult } from '../api/types';

interface State {
  celebration: CheckInResult | null;
  pushCelebration: (r: CheckInResult) => void;
  clearCelebration: () => void;
}

export const useUIStore = create<State>((set) => ({
  celebration: null,
  pushCelebration: (r) => set({ celebration: r }),
  clearCelebration: () => set({ celebration: null }),
}));
