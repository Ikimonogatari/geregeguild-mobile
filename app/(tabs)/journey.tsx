import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { FlashList } from '@shopify/flash-list';
import { Text, View, Image, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { profileApi } from '../../src/api/profile';
import { ProfileHeader } from '../../src/features/profile/ProfileHeader';
import { EmptyState } from '../../src/components/EmptyState';
import { BadgeGallery } from '../../src/features/badges/BadgeGallery';
import { Profile } from '../../src/api/types';

function LoreList({ profile }: { profile: Profile }) {
  const router = useRouter();
  if (profile.lore.length === 0) {
    return (
      <EmptyState
        title="Your caravan begins with the first step."
        cta="Open the map"
        onPress={() => router.replace('/(tabs)/map' as any)}
      />
    );
  }
  return (
    <FlashList
      data={profile.lore}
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
  );
}

export default function Journey() {
  const [tab, setTab] = useState<'lore' | 'badges'>('lore');
  const { data: p, isLoading } = useQuery({ queryKey: ['profile'], queryFn: profileApi.me });
  if (isLoading || !p) return <View className="flex-1 bg-ink" />;

  return (
    <View className="flex-1 bg-ink">
      <View className="p-4 gap-3">
        <ProfileHeader p={p} />
        <View className="flex-row gap-4">
          <Pressable onPress={() => setTab('lore')}>
            <Text className={`font-heading text-base ${tab === 'lore' ? 'text-gold' : 'text-muted'}`}>Lore</Text>
          </Pressable>
          <Pressable onPress={() => setTab('badges')}>
            <Text className={`font-heading text-base ${tab === 'badges' ? 'text-gold' : 'text-muted'}`}>Badges</Text>
          </Pressable>
        </View>
      </View>
      {tab === 'lore' ? <LoreList profile={p} /> : <BadgeGallery />}
    </View>
  );
}
