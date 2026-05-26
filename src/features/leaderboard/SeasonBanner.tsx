import { useQuery } from '@tanstack/react-query';
import { View, Text } from 'react-native';
import { seasonApi } from '../../api/season';
import { t } from '../../i18n';

function formatRemaining(endsAt: Date): string {
  const ms = endsAt.getTime() - Date.now();
  if (ms <= 0) return 'closing…';
  const days = Math.floor(ms / (24 * 3_600_000));
  const hours = Math.floor((ms % (24 * 3_600_000)) / 3_600_000);
  if (days > 0) return `${days}d ${hours}h`;
  const mins = Math.floor((ms % 3_600_000) / 60_000);
  return `${hours}h ${mins}m`;
}

export function SeasonBanner() {
  const { data: s } = useQuery({
    queryKey: ['season', 'current'],
    queryFn: seasonApi.current,
    refetchInterval: 60_000,
  });
  if (!s) return null;
  return (
    <View className="mx-4 mt-2 mb-1 px-4 py-2 rounded-2xl bg-charcoal border border-gold/30 flex-row justify-between items-center">
      <Text className="text-cream font-heading text-sm">{t('board.season', { n: s.id })}</Text>
      <Text className="text-gold font-sans text-xs">{t('board.endsIn', { t: formatRemaining(new Date(s.endsAt)) })}</Text>
    </View>
  );
}
