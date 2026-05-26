import { useQuery } from '@tanstack/react-query';
import { View } from 'react-native';
import { profileApi } from '../../src/api/profile';
import { GuildBrowse } from '../../src/features/guild/GuildBrowse';
import { GuildDashboard } from '../../src/features/guild/GuildDashboard';

export default function GuildTab() {
  const { data: p, isLoading } = useQuery({ queryKey: ['profile'], queryFn: profileApi.me });
  if (isLoading || !p) return <View className="flex-1 bg-ink" />;
  return p.guildId ? <GuildDashboard guildId={p.guildId} /> : <GuildBrowse />;
}
