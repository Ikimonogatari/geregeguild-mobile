import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ScrollView, Text, View, Image, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { Crown, Shield, Users, Sparkles, LogOut, Share2 } from 'lucide-react-native';
import { guildsApi } from '../../api/guilds';
import { profileApi } from '../../api/profile';
import { ErrorBanner } from '../../components/ErrorBanner';
import { GuildMember } from '../../api/types';
import { t } from '../../i18n';

function initials(name: string): string {
  return name
    .split(/\s+/).filter(Boolean).slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '').join('') || name[0]?.toUpperCase() || '?';
}

function StatBlock({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
  return (
    <View className="flex-1 bg-charcoal rounded-2xl p-3 gap-1 border border-gold/15">
      <View className="flex-row items-center gap-1.5">
        {icon}
        <Text className="text-muted font-sans text-[9px] tracking-widest uppercase">{label}</Text>
      </View>
      <Text className="text-cream font-heading text-xl">{value}</Text>
    </View>
  );
}

function MemberRow({ member, rank, isMe }: { member: GuildMember; rank: number; isMe: boolean }) {
  const roleLabel = member.guildRole === 'owner' ? 'Owner' : member.guildRole === 'officer' ? 'Officer' : null;
  return (
    <View
      className={`flex-row items-center gap-3 p-3 rounded-2xl my-1 border ${
        isMe ? 'bg-gold/10 border-gold' : 'bg-charcoal border-gold/10'
      }`}
    >
      <View className="w-7 items-center">
        {rank <= 3 ? (
          <Text className="text-gold font-heading">#{rank}</Text>
        ) : (
          <Text className="text-muted font-sans text-xs">{rank}</Text>
        )}
      </View>
      <View
        style={{ width: 36, height: 36, borderRadius: 18, borderWidth: 1.5, borderColor: '#C5A059' }}
        className="bg-ink items-center justify-center"
      >
        {member.guildRole === 'owner' ? (
          <Crown color="#C5A059" size={14} strokeWidth={2.4} />
        ) : (
          <Text className="text-gold font-heading text-xs">{initials(member.username)}</Text>
        )}
      </View>
      <View className="flex-1">
        <View className="flex-row items-center gap-2">
          <Text className="text-cream font-heading" numberOfLines={1}>{member.username}</Text>
          {isMe && (
            <View className="px-1.5 py-0.5 rounded-full bg-gold">
              <Text className="text-charcoal font-heading text-[9px] tracking-widest uppercase">You</Text>
            </View>
          )}
          {roleLabel && (
            <View className="px-1.5 py-0.5 rounded-full bg-gold/15 border border-gold/40">
              <Text className="text-gold font-heading text-[9px] tracking-widest uppercase">{roleLabel}</Text>
            </View>
          )}
        </View>
        <Text className="text-muted font-sans text-xs">{member.rank} · L{member.xp}</Text>
      </View>
      <View className="items-end">
        <Text className="text-gold font-heading">{member.xp}</Text>
        <Text className="text-muted font-sans text-[9px] tracking-widest uppercase">karma</Text>
      </View>
    </View>
  );
}

export function GuildDashboard({ guildId }: { guildId: string }) {
  const insets = useSafeAreaInsets();
  const qc = useQueryClient();
  const { data: guild, isLoading, isError, refetch } = useQuery({
    queryKey: ['guild', guildId],
    queryFn: () => guildsApi.get(guildId),
  });
  const { data: me } = useQuery({ queryKey: ['profile'], queryFn: profileApi.me });
  const leave = useMutation({
    mutationFn: () => guildsApi.leave(guildId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['profile'] });
      qc.invalidateQueries({ queryKey: ['guild', guildId] });
    },
  });

  if (isError) {
    return (
      <View className="flex-1 bg-ink" style={{ paddingTop: insets.top + 12 }}>
        <ErrorBanner message={t('common.errorGeneric')} onRetry={() => refetch()} />
      </View>
    );
  }
  if (isLoading || !guild) return <View className="flex-1 bg-ink" />;

  const sortedMembers = [...guild.members].sort((a, b) => b.xp - a.xp);
  const owner = guild.members.find((m) => m.guildRole === 'owner');
  const officerCount = guild.members.filter((m) => m.guildRole === 'officer').length;
  const topContributor = sortedMembers[0];
  const myShare = me ? sortedMembers.find((m) => m.username === me.username) : null;
  const myShareIndex = me ? sortedMembers.findIndex((m) => m.username === me.username) : -1;

  return (
    <ScrollView
      className="flex-1 bg-ink"
      contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: 32, paddingHorizontal: 16, gap: 16 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Banner card */}
      <MotiView
        from={{ opacity: 0, translateY: 8 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: 'timing', duration: 400 }}
        className="bg-charcoal rounded-3xl p-5 gap-3 border border-gold/25 overflow-hidden"
      >
        <View className="flex-row items-center gap-3">
          <View
            style={{ width: 56, height: 56, borderRadius: 28, borderWidth: 2, borderColor: '#C5A059' }}
            className="bg-ink items-center justify-center"
          >
            <Shield color="#C5A059" size={26} strokeWidth={2} />
          </View>
          <View className="flex-1">
            <View className="flex-row items-center gap-2">
              <View className="px-2 py-0.5 rounded-md bg-gold/15 border border-gold/40">
                <Text className="text-gold font-heading text-xs">{guild.tag}</Text>
              </View>
              <Text className="text-cream font-heading text-xl flex-1" numberOfLines={1}>{guild.name}</Text>
            </View>
            {!!guild.motto && (
              <Text className="text-muted font-sans text-xs mt-1" numberOfLines={2}>{guild.motto}</Text>
            )}
          </View>
        </View>

        <View className="flex-row items-end gap-2 mt-2">
          <Text className="text-cream font-heading" style={{ fontSize: 40, lineHeight: 44 }}>
            {guild.totalKarma}
          </Text>
          <Text className="text-muted font-sans text-xs mb-2">{t('guild.dashboard.totalKarma')}</Text>
        </View>
      </MotiView>

      {/* Stat grid */}
      <View className="flex-row gap-3">
        <StatBlock
          icon={<Users color="#C5A059" size={12} strokeWidth={2.4} />}
          label="Members"
          value={guild.members.length}
        />
        <StatBlock
          icon={<Crown color="#C5A059" size={12} strokeWidth={2.4} />}
          label="Officers"
          value={officerCount}
        />
        <StatBlock
          icon={<Sparkles color="#C5A059" size={12} strokeWidth={2.4} />}
          label="Top"
          value={topContributor ? topContributor.xp : '—'}
        />
      </View>

      {/* Owner card */}
      {owner && (
        <View className="bg-charcoal rounded-2xl p-3 flex-row items-center gap-3 border border-gold/15">
          <View className="w-9 h-9 rounded-full bg-gold/15 items-center justify-center border border-gold/40">
            <Crown color="#C5A059" size={16} strokeWidth={2.4} />
          </View>
          <View className="flex-1">
            <Text className="text-muted font-sans text-[10px] tracking-widest uppercase">Founded by</Text>
            <Text className="text-cream font-heading">{owner.username}</Text>
          </View>
          <Pressable
            onPress={() => Haptics.selectionAsync().catch(() => {})}
            accessibilityLabel="Share guild"
            className="w-9 h-9 rounded-full border border-gold/40 items-center justify-center"
          >
            <Share2 color="#C5A059" size={14} strokeWidth={2.4} />
          </Pressable>
        </View>
      )}

      {/* My contribution card */}
      {myShare && (
        <View className="bg-gold/8 rounded-2xl p-4 border-2 border-gold gap-2">
          <View className="flex-row items-center justify-between">
            <Text className="text-muted font-sans text-[10px] tracking-widest uppercase">Your contribution</Text>
            <Text className="text-gold font-heading text-xs">
              {myShareIndex >= 0 ? `Rank #${myShareIndex + 1}` : ''}
            </Text>
          </View>
          <View className="flex-row items-end gap-2">
            <Text className="text-cream font-heading" style={{ fontSize: 28, lineHeight: 30 }}>
              {myShare.xp}
            </Text>
            <Text className="text-muted font-sans text-xs mb-1">
              of {guild.totalKarma} karma
            </Text>
          </View>
          {/* progress bar */}
          <View className="h-1.5 bg-ink rounded-full overflow-hidden">
            <View
              className="h-1.5 bg-gold"
              style={{ width: `${guild.totalKarma > 0 ? Math.round((myShare.xp / guild.totalKarma) * 100) : 0}%` }}
            />
          </View>
        </View>
      )}

      {/* Members list (contribution leaderboard) */}
      <View>
        <View className="flex-row items-center justify-between mb-2 mt-2">
          <Text className="text-cream font-heading text-lg">
            {t('guild.dashboard.members', { n: guild.members.length })}
          </Text>
          <Text className="text-muted font-sans text-[10px] tracking-widest uppercase">By karma</Text>
        </View>
        {sortedMembers.map((m, i) => (
          <MemberRow
            key={m.id}
            member={m}
            rank={i + 1}
            isMe={me?.username === m.username}
          />
        ))}
      </View>

      {/* Leave button */}
      <Pressable
        onPress={() => { Haptics.selectionAsync().catch(() => {}); leave.mutate(); }}
        accessibilityRole="button"
        accessibilityLabel={t('guild.dashboard.leave')}
        disabled={leave.isPending}
        className={`flex-row items-center justify-center gap-2 h-14 rounded-2xl border border-danger/50 mt-2 ${leave.isPending ? 'opacity-40' : 'active:opacity-80'}`}
      >
        <LogOut color="#C4564B" size={16} strokeWidth={2.4} />
        <Text className="text-danger font-heading text-base">
          {leave.isPending ? t('guild.dashboard.leaving') : t('guild.dashboard.leave')}
        </Text>
      </Pressable>
      <Text className="text-muted font-sans text-xs text-center">{t('guild.dashboard.leaveNote')}</Text>
    </ScrollView>
  );
}
