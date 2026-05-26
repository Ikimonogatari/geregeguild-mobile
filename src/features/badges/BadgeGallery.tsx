import { useQuery } from '@tanstack/react-query';
import { View, Pressable, ScrollView, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { badgesApi } from '../../api/badges';
import { BadgeMedal } from '../../components/BadgeMedal';

export function BadgeGallery() {
  const router = useRouter();
  const { data: badges = [], isLoading } = useQuery({ queryKey: ['badges'], queryFn: badgesApi.list });

  if (isLoading) return <View className="flex-1 bg-ink" />;
  if (badges.length === 0) {
    return (
      <View className="flex-1 items-center justify-center p-6">
        <Text className="text-muted font-sans">No badges yet.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <View className="flex-row flex-wrap gap-4 justify-start">
        {badges.map(b => (
          <Pressable key={b.id} onPress={() => router.push(`/badge/${b.id}` as any)}>
            <BadgeMedal tier={b.tier} label={b.name} dim={!b.earned} />
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}
