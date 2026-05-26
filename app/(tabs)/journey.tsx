import { useQuery } from '@tanstack/react-query';
import { FlashList } from '@shopify/flash-list';
import { Text, View, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { profileApi } from '../../src/api/profile';
import { ProfileHeader } from '../../src/features/profile/ProfileHeader';
import { EmptyState } from '../../src/components/EmptyState';

export default function Journey() {
  const router = useRouter();
  const { data: p, isLoading } = useQuery({ queryKey: ['profile'], queryFn: profileApi.me });
  if (isLoading || !p) return <View className="flex-1 bg-ink" />;
  return (
    <View className="flex-1 bg-ink">
      <View className="p-4"><ProfileHeader p={p} /></View>
      {p.lore.length === 0 ? (
        <EmptyState
          title="Your caravan begins with the first step."
          cta="Open the map"
          onPress={() => router.replace('/(tabs)/map' as any)}
        />
      ) : (
        <FlashList
          data={p.lore}
          renderItem={({ item }) => (
            <View className="bg-charcoal rounded-2xl p-4 mx-4 my-2 flex-row gap-3">
              {!!item.imageUrl && <Image source={{ uri: item.imageUrl }} className="w-14 h-14 rounded-xl" />}
              <View className="flex-1">
                <Text className="text-cream font-heading">{item.name}</Text>
                <Text className="text-muted font-sans text-xs" numberOfLines={2}>{item.lore}</Text>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}
