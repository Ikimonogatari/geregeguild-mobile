import { useMutation, useQueryClient } from '@tanstack/react-query';
import { checkinApi, CheckInBody } from '../../api/checkin';
import { newIdemKey } from '../../lib/idemkey';
import { Coord } from '../../hooks/useLocation';
import { useUIStore } from '../../stores/uiStore';
import { offlineQueue } from './offlineQueue';

export class CheckInQueuedError extends Error {
  constructor() { super('offline-queued'); this.name = 'CheckInQueuedError'; }
}

export function useCheckIn(poiId: string, coord: Coord | null) {
  const qc = useQueryClient();
  const push = useUIStore(s => s.pushCelebration);
  return useMutation({
    mutationFn: async () => {
      if (!coord) throw new Error('No GPS fix');
      const body: CheckInBody = {
        poiId,
        lat: coord.lat,
        lng: coord.lng,
        accuracy: coord.accuracy,
        idemKey: newIdemKey(),
      };
      try {
        return await checkinApi.do(body);
      } catch (e: any) {
        // axios error with no `response` field = transport / offline
        if (e?.response == null) {
          await offlineQueue.push(body);
          throw new CheckInQueuedError();
        }
        throw e;
      }
    },
    onSuccess: (result) => {
      push(result);
      qc.invalidateQueries({ queryKey: ['profile'] });
      qc.invalidateQueries({ queryKey: ['pois'] });
      qc.invalidateQueries({ queryKey: ['poi', poiId] }); // refresh stats + experiences for this POI
    },
  });
}
