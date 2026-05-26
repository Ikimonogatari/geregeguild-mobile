import { useRef } from 'react';
import { View } from 'react-native';
import { shareCheckIn, Rail } from './share';

export function useShare() {
  const ref = useRef<View>(null);
  const trigger = (caption: string, webUrl: string): Promise<Rail> =>
    shareCheckIn(ref.current, caption, webUrl);
  return { ref, trigger };
}
