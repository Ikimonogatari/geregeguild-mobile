import { useQuery } from '@tanstack/react-query';
import { View } from 'react-native';
import { useState } from 'react';
import { MongoliaMap } from '../../src/features/map/MongoliaMap';
import { POIPin } from '../../src/features/map/POIPin';
import { POISheet } from '../../src/features/map/POISheet';
import { poisApi } from '../../src/api/pois';
import { profileApi } from '../../src/api/profile';
import { POI } from '../../src/api/types';

export default function MapScreen() {
  const { data: pois = [] } = useQuery({ queryKey: ['pois'], queryFn: poisApi.list });
  const { data: profile } = useQuery({ queryKey: ['profile'], queryFn: profileApi.me });
  const unlocked = new Set(profile?.unlockedPOIs ?? []);
  const [active, setActive] = useState<POI | null>(null);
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
      <POISheet
        poi={active}
        onClose={() => setActive(null)}
        unlocked={active ? unlocked.has(active.id) : false}
      />
    </View>
  );
}
