import { useEffect, useRef } from 'react';
import { AppState } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { useQueryClient } from '@tanstack/react-query';
import { useUIStore } from '../../stores/uiStore';
import { checkinApi } from '../../api/checkin';
import { offlineQueue } from './offlineQueue';

export function OfflineFlusher() {
  const qc = useQueryClient();
  const push = useUIStore(s => s.pushCelebration);
  const flushing = useRef(false);

  const flush = async () => {
    if (flushing.current) return;
    flushing.current = true;
    try {
      const queued = await offlineQueue.list();
      for (const item of queued) {
        try {
          const result = await checkinApi.do(item);
          push(result);
          await offlineQueue.drop(item.idemKey);
        } catch (e: any) {
          // server rejected (e.g. cooldown by the time we reconnect) — drop the item; don't loop
          if (e?.response != null) {
            await offlineQueue.drop(item.idemKey);
          } else {
            // still offline — stop the loop and try again later
            break;
          }
        }
      }
      qc.invalidateQueries({ queryKey: ['profile'] });
      qc.invalidateQueries({ queryKey: ['pois'] });
    } finally {
      flushing.current = false;
    }
  };

  useEffect(() => {
    const netSub = NetInfo.addEventListener(state => {
      if (state.isConnected && state.isInternetReachable !== false) flush();
    });
    const appSub = AppState.addEventListener('change', s => {
      if (s === 'active') flush();
    });
    flush(); // try once on mount
    return () => { netSub(); appSub.remove(); };
  }, []);

  return null;
}
