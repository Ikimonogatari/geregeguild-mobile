import { Text, View } from 'react-native';
import { Button } from '../../components/Button';
import { useLocation } from '../../hooks/useLocation';
import { haversineMeters } from '../../lib/distance';
import { useCheckIn, CheckInQueuedError } from './useCheckIn';
import { POI } from '../../api/types';

export function CheckInButton({ poi, unlocked }: { poi: POI; unlocked: boolean }) {
  const { coord, status } = useLocation();
  const m = useCheckIn(poi.id, coord);

  if (status !== 'ready' || !coord) {
    return <Button label="Locating…" onPress={() => {}} disabled />;
  }

  const radius = poi.radiusMeters || 100;
  const distance = haversineMeters(coord.lat, coord.lng, poi.latitude, poi.longitude);
  const inRange = distance <= radius;

  if (!inRange) {
    const remaining = Math.round(distance - radius);
    return <Button label={`Get closer · ${remaining} m`} onPress={() => {}} disabled />;
  }

  const baseKarma = poi.baseKarma || 50;
  const label = unlocked ? `Revisit · +${Math.round(baseKarma * 0.10)} karma` : 'Claim the gerege';
  const errMsg = m.error instanceof CheckInQueuedError
    ? 'Saved — will sync when you reconnect.'
    : (m.error as any)?.response?.data?.message;

  return (
    <View>
      <Button
        label={m.isPending ? 'Claiming…' : label}
        onPress={() => m.mutate()}
        disabled={m.isPending}
        variant={unlocked ? 'secondary' : 'primary'}
      />
      {errMsg && <Text className="text-danger text-sm mt-2 font-sans">{errMsg}</Text>}
    </View>
  );
}
