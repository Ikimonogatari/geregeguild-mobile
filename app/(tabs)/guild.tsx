import { useQuery } from '@tanstack/react-query';
import { View } from 'react-native';
import { profileApi } from '../../src/api/profile';
import { GuildBrowse } from '../../src/features/guild/GuildBrowse';
import { GuildDashboard } from '../../src/features/guild/GuildDashboard';
import { ErrorBanner } from '../../src/components/ErrorBanner';
import { t } from '../../src/i18n';

export default function GuildTab() {
  const { data: p, isLoading, isError, refetch } = useQuery({ queryKey: ['profile'], queryFn: profileApi.me });
  if (isLoading || (!p && !isError)) return <View className="flex-1 bg-ink" />;
  if (isError) return (
    <View className="flex-1 bg-ink">
      <ErrorBanner message={t('common.errorGeneric')} onRetry={() => refetch()} />
    </View>
  );
  return p!.guildId ? <GuildDashboard guildId={p!.guildId} /> : <GuildBrowse />;
}
