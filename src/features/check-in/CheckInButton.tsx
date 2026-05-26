import { Text, View } from 'react-native';
import { Button } from '../../components/Button';
import { useLocation } from '../../hooks/useLocation';
import { haversineMeters } from '../../lib/distance';
import { useCheckIn, CheckInQueuedError } from './useCheckIn';
import { POI } from '../../api/types';
import { t } from '../../i18n';

export function CheckInButton({ poi, unlocked }: { poi: POI; unlocked: boolean }) {
  const { coord, status } = useLocation();
  const m = useCheckIn(poi.id, coord);

  if (status !== 'ready' || !coord) {
    return <Button label={t('checkin.locating')} onPress={() => {}} disabled />;
  }

  const radius = poi.radiusMeters || 100;
  const distance = haversineMeters(coord.lat, coord.lng, poi.latitude, poi.longitude);
  const inRange = distance <= radius;

  if (!inRange) {
    const remaining = Math.round(distance - radius);
    return <Button label={t('checkin.getCloser', { m: remaining })} onPress={() => {}} disabled />;
  }

  const baseKarma = poi.baseKarma || 50;
  const label = unlocked
    ? t('checkin.revisit', { karma: Math.round(baseKarma * 0.10) })
    : t('checkin.claim');
  const errMsg = m.error instanceof CheckInQueuedError
    ? t('checkin.queued')
    : (m.error as any)?.response?.data?.message;

  return (
    <View>
      <Button
        label={m.isPending ? t('checkin.claiming') : label}
        onPress={() => m.mutate()}
        disabled={m.isPending}
        variant={unlocked ? 'secondary' : 'primary'}
      />
      {errMsg && <Text className="text-danger text-sm mt-2 font-sans">{errMsg}</Text>}
    </View>
  );
}
