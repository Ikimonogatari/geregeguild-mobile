import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { FlashList } from '@shopify/flash-list';
import { Text, View, Image, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { profileApi } from '../../src/api/profile';
import { ProfileHeader } from '../../src/features/profile/ProfileHeader';
import { EmptyState } from '../../src/components/EmptyState';
import { ErrorBanner } from '../../src/components/ErrorBanner';
import { BadgeGallery } from '../../src/features/badges/BadgeGallery';
import { Profile } from '../../src/api/types';
import { t } from '../../src/i18n';

function LoreList({ profile }: { profile: Profile }) {
  const router = useRouter();
  if (profile.lore.length === 0) {
    return (
      <EmptyState
        title={t('journey.empty.title')}
        cta={t('journey.empty.cta')}
        onPress={() => router.replace('/(tabs)/map' as any)}
      />
    );
  }
  return (
    <FlashList
      data={profile.lore}
      renderItem={({ item }) => (
        <View className="bg-charcoal rounded-2xl p-4 mx-4 my-2 flex-row gap-3">
          {!!item.imageUrl && <Image source={{ uri: item.imageUrl }} className="w-14 h-14 rounded-xl" accessibilityIgnoresInvertColors />}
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
  const { data: p, isLoading, isError, refetch } = useQuery({ queryKey: ['profile'], queryFn: profileApi.me });
  if (isLoading || (!p && !isError)) return <View className="flex-1 bg-ink" />;

  if (isError) return (
    <View className="flex-1 bg-ink">
      <ErrorBanner message="Could not load your journey." onRetry={() => refetch()} />
    </View>
  );

  return (
    <View className="flex-1 bg-ink">
      <View className="p-4 gap-3">
        <ProfileHeader p={p!} />
        <View className="flex-row gap-4">
          <Pressable
            onPress={() => { Haptics.selectionAsync()?.catch(() => {}); setTab('lore'); }}
            accessibilityLabel="Lore tab"
          >
            <Text className={`font-heading text-base ${tab === 'lore' ? 'text-gold' : 'text-muted'}`}>{t('journey.tab.lore')}</Text>
          </Pressable>
          <Pressable
            onPress={() => { Haptics.selectionAsync()?.catch(() => {}); setTab('badges'); }}
            accessibilityLabel="Badges tab"
          >
            <Text className={`font-heading text-base ${tab === 'badges' ? 'text-gold' : 'text-muted'}`}>{t('journey.tab.badges')}</Text>
          </Pressable>
        </View>
      </View>
      {tab === 'lore' ? <LoreList profile={p!} /> : <BadgeGallery />}
    </View>
  );
}
