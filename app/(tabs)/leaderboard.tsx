import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { FlashList } from '@shopify/flash-list';
import { View, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LeaderboardTabs } from '../../src/features/leaderboard/LeaderboardTabs';
import { BoardRow } from '../../src/features/leaderboard/BoardRow';
import { SeasonBanner } from '../../src/features/leaderboard/SeasonBanner';
import { Podium } from '../../src/features/leaderboard/Podium';
import { leaderboardApi } from '../../src/api/leaderboard';
import { EmptyState } from '../../src/components/EmptyState';
import { ErrorBanner } from '../../src/components/ErrorBanner';
import { t } from '../../src/i18n';

type Scope = 'global' | 'friends' | 'guild' | 'province';
type BoardWindow = 'season' | 'alltime';

export default function Leaderboard() {
  const insets = useSafeAreaInsets();
  const [scope, setScope] = useState<Scope>('global');
  const [win, setWin] = useState<BoardWindow>('season');

  const { data: rows = [], isLoading, isError, refetch, isRefetching } = useQuery({
    queryKey: ['board', scope, win],
    queryFn: () => leaderboardApi.get(scope, win),
  });

  const top3 = rows.slice(0, 3);
  const rest = rows.slice(3);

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
              <Podium entries={top3} />
              {rest.length > 0 && (
                <View className="flex-row items-center gap-3 px-4 my-2">
                  <View className="flex-1 h-px bg-gold/15" />
                  <Text className="text-muted font-sans text-[10px] tracking-widest uppercase">All riders</Text>
                  <View className="flex-1 h-px bg-gold/15" />
                </View>
              )}
            </View>
          }
          renderItem={({ item, index }) => <BoardRow rank={index + 4} e={item} />}
          onRefresh={refetch}
          refreshing={isRefetching}
          contentContainerStyle={{ paddingBottom: 24 }}
        />
      )}
    </View>
  );
}
