import { useMutation, useQueryClient } from '@tanstack/react-query';
import { checkinApi } from '../../api/checkin';
import { newIdemKey } from '../../lib/idemkey';
import { Coord } from '../../hooks/useLocation';
import { useUIStore } from '../../stores/uiStore';

export function useCheckIn(poiId: string, coord: Coord | null) {
  const qc = useQueryClient();
  const push = useUIStore(s => s.pushCelebration);
  return useMutation({
    mutationFn: async () => {
      if (!coord) throw new Error('No GPS fix');
      return checkinApi.do({
        poiId,
        lat: coord.lat,
        lng: coord.lng,
        accuracy: coord.accuracy,
        idemKey: newIdemKey(),
      });
    },
    onSuccess: (result) => {
      push(result);
      qc.invalidateQueries({ queryKey: ['profile'] });
      qc.invalidateQueries({ queryKey: ['pois'] });
    },
  });
}
