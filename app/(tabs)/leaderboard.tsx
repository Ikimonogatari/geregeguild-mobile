import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { FlashList } from '@shopify/flash-list';
import { View, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Trophy, TrendingUp } from 'lucide-react-native';
import { LeaderboardTabs } from '../../src/features/leaderboard/LeaderboardTabs';
import { BoardRow } from '../../src/features/leaderboard/BoardRow';
import { SeasonBanner } from '../../src/features/leaderboard/SeasonBanner';
import { Podium } from '../../src/features/leaderboard/Podium';
import { leaderboardApi } from '../../src/api/leaderboard';
import { profileApi } from '../../src/api/profile';
import { EmptyState } from '../../src/components/EmptyState';
import { ErrorBanner } from '../../src/components/ErrorBanner';
import { t } from '../../src/i18n';

type Scope = 'global' | 'friends' | 'guild' | 'province';
type BoardWindow = 'season' | 'alltime';

function StatChip({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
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

export default function Leaderboard() {
  const insets = useSafeAreaInsets();
  const [scope, setScope] = useState<Scope>('global');
  const [win, setWin] = useState<BoardWindow>('season');

  const { data: rows = [], isLoading, isError, refetch, isRefetching } = useQuery({
    queryKey: ['board', scope, win],
    queryFn: () => leaderboardApi.get(scope, win),
  });
  const { data: me } = useQuery({ queryKey: ['profile'], queryFn: profileApi.me });

  const meIndex = me ? rows.findIndex((r) => r.username === me.username) : -1;
  const myRank = meIndex >= 0 ? meIndex + 1 : null;
  const top3 = rows.slice(0, 3);
  const rest = rows.slice(3);
  const totalKarma = rows.reduce((sum, r) => sum + r.xp, 0);

  const Header = (
    <View style={{ paddingTop: insets.top + 4 }}>
      <SeasonBanner />
      <LeaderboardTabs
        scope={scope}
        window={win}
        onChange={(s, w) => { setScope(s); setWin(w as BoardWindow); }}
      />
    </View>
  );

  if (isError) {
    return (
      <View className="flex-1 bg-ink">
        {Header}
        <ErrorBanner message={t('board.couldNotLoad')} onRetry={() => refetch()} />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-ink">
      {Header}

      {isLoading ? (
        <View className="flex-1" />
      ) : rows.length === 0 ? (
        <EmptyState title={t('board.empty')} />
      ) : (
        <FlashList
          data={rest}
          ListHeaderComponent={
            <View>
              {/* Stat row */}
              <View className="flex-row gap-3 px-4 mt-2">
                <StatChip
                  icon={<Trophy color="#C5A059" size={12} strokeWidth={2.4} />}
                  label="Riders"
                  value={rows.length}
                />
                <StatChip
                  icon={<TrendingUp color="#C5A059" size={12} strokeWidth={2.4} />}
                  label="Total karma"
                  value={totalKarma}
                />
                <StatChip
                  icon={<Trophy color="#C5A059" size={12} strokeWidth={2.4} />}
                  label="Your rank"
                  value={myRank ? `#${myRank}` : '—'}
                />
              </View>

              <Podium entries={top3} />

              {/* Your position card if not in top 3 */}
              {me && myRank && myRank > 3 && (
                <View className="mx-4 my-2 bg-gold/8 rounded-2xl border-2 border-gold p-3 flex-row items-center gap-3">
                  <View className="w-10 h-10 rounded-full bg-gold/20 items-center justify-center border-2 border-gold">
                    <Text className="text-gold font-heading">#{myRank}</Text>
                  </View>
                  <View className="flex-1">
                    <View className="flex-row items-center gap-2">
                      <Text className="text-cream font-heading">{me.username}</Text>
                      <View className="px-1.5 py-0.5 rounded-full bg-gold">
                        <Text className="text-charcoal font-heading text-[9px] tracking-widest uppercase">You</Text>
                      </View>
                    </View>
                    <Text className="text-muted font-sans text-xs">{me.rank} · L{me.level}</Text>
                  </View>
                  <View className="items-end">
                    <Text className="text-gold font-heading text-base">{rows[meIndex].xp}</Text>
                    <Text className="text-muted font-sans text-[9px] tracking-widest uppercase">karma</Text>
                  </View>
                </View>
              )}

              {rest.length > 0 && (
                <View className="flex-row items-center gap-3 px-4 my-2">
                  <View className="flex-1 h-px bg-gold/15" />
                  <Text className="text-muted font-sans text-[10px] tracking-widest uppercase">All riders</Text>
                  <View className="flex-1 h-px bg-gold/15" />
                </View>
              )}
            </View>
          }
          renderItem={({ item, index }) => {
            const actualRank = index + 4;
            const isMe = me?.username === item.username;
            return <BoardRow rank={actualRank} e={item} highlight={isMe} />;
          }}
          onRefresh={refetch}
          refreshing={isRefetching}
          contentContainerStyle={{ paddingBottom: 32 }}
        />
      )}
    </View>
  );
}
