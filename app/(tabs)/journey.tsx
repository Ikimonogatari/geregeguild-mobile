import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { FlashList } from '@shopify/flash-list';
import { Text, View, Image, Pressable, ScrollView } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { MapPin, Sparkles } from 'lucide-react-native';
import { profileApi } from '../../src/api/profile';
import { ProfileHeader } from '../../src/features/profile/ProfileHeader';
import { EmptyState } from '../../src/components/EmptyState';
import { ErrorBanner } from '../../src/components/ErrorBanner';
import { BadgeGallery } from '../../src/features/badges/BadgeGallery';
import { Profile } from '../../src/api/types';
import { t } from '../../src/i18n';

function StatPill({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
  return (
    <View className="flex-1 bg-charcoal rounded-2xl p-4 gap-2 border border-gold/15">
      <View className="flex-row items-center gap-2">
        {icon}
        <Text className="text-muted font-sans text-[10px] tracking-widest uppercase">{label}</Text>
      </View>
      <Text className="text-cream font-heading text-2xl">{value}</Text>
    </View>
  );
}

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
      renderItem={({ item, index }) => (
        <MotiView
          from={{ opacity: 0, translateY: 6 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 300, delay: Math.min(index * 40, 400) }}
          className="bg-charcoal rounded-2xl p-3 mx-4 my-1.5 flex-row gap-3 border border-gold/10"
        >
          {item.imageUrl ? (
            <Image
              source={{ uri: item.imageUrl }}
              style={{ width: 64, height: 64, borderRadius: 14 }}
              accessibilityIgnoresInvertColors
            />
          ) : (
            <View style={{ width: 64, height: 64, borderRadius: 14 }} className="bg-ink items-center justify-center">
              <MapPin color="#C5A059" size={22} strokeWidth={2} />
            </View>
          )}
          <View className="flex-1 justify-center">
            <Text className="text-cream font-heading text-base" numberOfLines={1}>{item.name}</Text>
            <Text className="text-muted font-sans text-xs mt-1" numberOfLines={2}>{item.lore || item.type}</Text>
          </View>
        </MotiView>
      )}
      contentContainerStyle={{ paddingVertical: 8 }}
    />
  );
}

export default function Journey() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<'lore' | 'badges'>('lore');
  const { data: p, isLoading, isError, refetch } = useQuery({ queryKey: ['profile'], queryFn: profileApi.me });

  if (isLoading || (!p && !isError)) return <View className="flex-1 bg-ink" />;
  if (isError) return (
    <View className="flex-1 bg-ink" style={{ paddingTop: insets.top + 12 }}>
      <ErrorBanner message="Could not load your journey." onRetry={() => refetch()} />
    </View>
  );

  const placesVisited = p!.lore.length;

  return (
    <View className="flex-1 bg-ink">
      <ScrollView
        contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: 8 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="px-4 gap-4">
          <ProfileHeader p={p!} />

          <View className="flex-row gap-3">
            <StatPill
              icon={<MapPin color="#C5A059" size={14} strokeWidth={2.4} />}
              label="Places"
              value={placesVisited}
            />
            <StatPill
              icon={<Sparkles color="#C5A059" size={14} strokeWidth={2.4} />}
              label="Rank"
              value={p!.rank}
            />
          </View>

          {/* Segmented control */}
          <View className="flex-row bg-charcoal rounded-2xl p-1 border border-gold/15">
            {(['lore', 'badges'] as const).map((k) => {
              const active = tab === k;
              return (
                <Pressable
                  key={k}
                  onPress={() => { Haptics.selectionAsync().catch(() => {}); setTab(k); }}
                  accessibilityRole="button"
                  accessibilityLabel={k === 'lore' ? 'Places tab' : 'Badges tab'}
                  className={`flex-1 h-10 items-center justify-center rounded-xl ${active ? 'bg-gold' : ''}`}
                >
                  <Text className={`font-heading text-sm ${active ? 'text-charcoal' : 'text-muted'}`}>
                    {k === 'lore' ? t('journey.tab.lore') : t('journey.tab.badges')}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {tab === 'lore' ? (
          <View className="mt-2" style={{ minHeight: 320 }}>
            <LoreList profile={p!} />
          </View>
        ) : (
          <View className="mt-2">
            <BadgeGallery />
          </View>
        )}
      </ScrollView>
    </View>
  );
}
