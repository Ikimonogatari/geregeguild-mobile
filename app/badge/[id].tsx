import { useLocalSearchParams, useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { View, Text, Pressable } from 'react-native';
import { badgesApi } from '../../src/api/badges';
import { BadgeMedal } from '../../src/components/BadgeMedal';

export default function BadgeDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { data: badges = [] } = useQuery({ queryKey: ['badges'], queryFn: badgesApi.list });
  const b = badges.find(x => x.id === id);
  if (!b) return null;
  return (
    <Pressable className="flex-1 bg-black/80 items-center justify-center" onPress={() => router.back()}>
      <View className="bg-charcoal rounded-3xl p-6 items-center gap-4 max-w-sm border border-gold">
        <BadgeMedal tier={b.tier} label="" dim={!b.earned} />
        <Text className="text-cream font-heading text-2xl">{b.name}</Text>
        <Text className="text-muted font-sans text-center">{b.description}</Text>
        <Text className="text-gold font-sans text-xs">{b.earned ? 'Earned' : 'Locked'}</Text>
      </View>
    </Pressable>
  );
}
