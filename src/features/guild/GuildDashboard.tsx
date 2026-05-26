import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ScrollView, Text, View } from 'react-native';
import { guildsApi } from '../../api/guilds';
import { Button } from '../../components/Button';
import { MemberList } from './MemberList';
import { t } from '../../i18n';

export function GuildDashboard({ guildId }: { guildId: string }) {
  const qc = useQueryClient();
  const { data: guild, isLoading } = useQuery({
    queryKey: ['guild', guildId],
    queryFn: () => guildsApi.get(guildId),
  });
  const leave = useMutation({
    mutationFn: () => guildsApi.leave(guildId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['profile'] });
      qc.invalidateQueries({ queryKey: ['guild', guildId] });
    },
  });

  if (isLoading || !guild) return <View className="flex-1 bg-ink" />;

  return (
    <ScrollView className="flex-1 bg-ink" contentContainerStyle={{ padding: 16, gap: 16 }}>
      <View className="bg-charcoal rounded-3xl p-5 gap-2">
        <Text className="text-gold font-heading text-2xl">[{guild.tag}] {guild.name}</Text>
        {!!guild.motto && <Text className="text-muted font-sans">{guild.motto}</Text>}
        <Text className="text-cream font-heading text-3xl mt-2">{guild.totalKarma}</Text>
        <Text className="text-muted font-sans text-xs">{t('guild.dashboard.totalKarma')}</Text>
      </View>

      <Text className="text-cream font-heading text-lg">{t('guild.dashboard.members', { n: guild.members.length })}</Text>
      <MemberList members={guild.members} />

      <Button label={leave.isPending ? t('guild.dashboard.leaving') : t('guild.dashboard.leave')} onPress={() => leave.mutate()} variant="secondary" disabled={leave.isPending} />
      <Text className="text-muted font-sans text-xs text-center">{t('guild.dashboard.leaveNote')}</Text>
    </ScrollView>
  );
}
