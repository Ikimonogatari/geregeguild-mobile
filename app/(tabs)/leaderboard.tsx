import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { FlashList } from '@shopify/flash-list';
import { View } from 'react-native';
import { LeaderboardTabs } from '../../src/features/leaderboard/LeaderboardTabs';
import { BoardRow } from '../../src/features/leaderboard/BoardRow';
import { SeasonBanner } from '../../src/features/leaderboard/SeasonBanner';
import { leaderboardApi } from '../../src/api/leaderboard';
import { EmptyState } from '../../src/components/EmptyState';
import { ErrorBanner } from '../../src/components/ErrorBanner';
import { t } from '../../src/i18n';

type Scope = 'global' | 'friends' | 'guild' | 'province';
type BoardWindow = 'season' | 'alltime';

export default function Leaderboard() {
  const [scope, setScope] = useState<Scope>('global');
  const [win, setWin] = useState<BoardWindow>('season');

  const { data: rows = [], isLoading, isError, refetch, isRefetching } = useQuery({
    queryKey: ['board', scope, win],
    queryFn: () => leaderboardApi.get(scope, win),
  });

  if (isError) return (
    <View className="flex-1 bg-ink">
      <SeasonBanner />
      <LeaderboardTabs
        scope={scope} window={win}
        onChange={(s, w) => { setScope(s); setWin(w as BoardWindow); }}
      />
      <ErrorBanner message={t('board.couldNotLoad')} onRetry={() => refetch()} />
    </View>
  );

  return (
    <View className="flex-1 bg-ink">
      <SeasonBanner />
      <LeaderboardTabs
        scope={scope} window={win}
        onChange={(s, w) => { setScope(s); setWin(w as BoardWindow); }}
      />
      {isLoading ? (
        <View className="flex-1" />
      ) : rows.length === 0 ? (
        <EmptyState title={t('board.empty')} />
      ) : (
        <View style={{ flex: 1 }}>
          <FlashList
            data={rows}
            renderItem={({ item, index }) => <BoardRow rank={index + 1} e={item} />}
            onRefresh={refetch}
            refreshing={isRefetching}
          />
        </View>
      )}
    </View>
  );
}
