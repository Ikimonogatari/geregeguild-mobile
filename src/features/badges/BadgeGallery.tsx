import { useQuery } from '@tanstack/react-query';
import { View, Pressable, ScrollView } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { badgesApi } from '../../api/badges';
import { BadgeMedal } from '../../components/BadgeMedal';
import { EmptyState } from '../../components/EmptyState';
import { ErrorBanner } from '../../components/ErrorBanner';

export function BadgeGallery() {
  const router = useRouter();
  const { data: badges = [], isLoading, isError, refetch } = useQuery({ queryKey: ['badges'], queryFn: badgesApi.list });

  if (isLoading) return <View className="flex-1 bg-ink" />;
  if (isError) return (
    <View className="flex-1 bg-ink">
      <ErrorBanner message="Could not load badges." onRetry={() => refetch()} />
    </View>
  );
  if (badges.length === 0) {
    return <EmptyState title="No badges yet." />;
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <View className="flex-row flex-wrap gap-4 justify-start">
        {badges.map(b => (
          <Pressable
            key={b.id}
            onPress={() => { Haptics.selectionAsync()?.catch(() => {}); router.push(`/badge/${b.id}` as any); }}
            accessibilityLabel={b.name}
          >
            <BadgeMedal tier={b.tier} label={b.name} dim={!b.earned} />
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}
