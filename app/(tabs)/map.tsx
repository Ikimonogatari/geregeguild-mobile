import { useQuery } from '@tanstack/react-query';
import { View, Text, Image } from 'react-native';
import { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MongoliaMap } from '../../src/features/map/MongoliaMap';
import { POIPin } from '../../src/features/map/POIPin';
import { POISheet } from '../../src/features/map/POISheet';
import { poisApi } from '../../src/api/pois';
import { profileApi } from '../../src/api/profile';
import { POI } from '../../src/api/types';
import { ErrorBanner } from '../../src/components/ErrorBanner';

export default function MapScreen() {
  const insets = useSafeAreaInsets();
  const { data: pois = [], isError, refetch } = useQuery({ queryKey: ['pois'], queryFn: poisApi.list });
  const { data: profile } = useQuery({ queryKey: ['profile'], queryFn: profileApi.me });
  const unlocked = new Set(profile?.unlockedPOIs ?? []);
  const [active, setActive] = useState<POI | null>(null);
  const totalPois = pois.length;
  const unlockedCount = pois.filter((p) => unlocked.has(p.id)).length;

  return (
    <View className="flex-1 bg-ink">
      <MongoliaMap>
        {pois.filter(p => !p.hidden || unlocked.has(p.id)).map(p => (
          <POIPin
            key={p.id}
            poi={p}
            unlocked={unlocked.has(p.id)}
            onPress={() => setActive(p)}
          />
        ))}
      </MongoliaMap>

      {/* Floating header chip overlaid on the map */}
      <View
        pointerEvents="box-none"
        style={{ position: 'absolute', top: insets.top + 8, left: 0, right: 0 }}
      >
        <View className="mx-4 bg-ink/85 border border-gold/25 rounded-2xl px-3 py-2 flex-row items-center gap-3">
          <Image
            source={require('../../assets/images/logo.png')}
            style={{ width: 72, height: 24 }}
            resizeMode="contain"
            accessibilityIgnoresInvertColors
          />
          <View className="flex-1" />
          {profile && (
            <View className="px-2 py-1 rounded-full bg-gold/15 border border-gold/40">
              <Text className="text-gold font-heading text-xs">L{profile.level} · {profile.rank}</Text>
            </View>
          )}
          <View className="px-2 py-1 rounded-full bg-charcoal border border-gold/30">
            <Text className="text-cream font-sans text-xs">{unlockedCount}/{totalPois}</Text>
          </View>
        </View>
        {isError && (
          <View className="mt-2">
            <ErrorBanner message="Could not load the map." onRetry={() => refetch()} />
          </View>
        )}
      </View>

      <POISheet
        poi={active}
        onClose={() => setActive(null)}
        unlocked={active ? unlocked.has(active.id) : false}
      />
    </View>
  );
}
