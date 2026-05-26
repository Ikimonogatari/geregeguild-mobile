import { useQuery } from '@tanstack/react-query';
import { View } from 'react-native';
import { MongoliaMap } from '../../src/features/map/MongoliaMap';
import { POIPin } from '../../src/features/map/POIPin';
import { poisApi } from '../../src/api/pois';
import { profileApi } from '../../src/api/profile';

export default function MapScreen() {
  const { data: pois = [] } = useQuery({ queryKey: ['pois'], queryFn: poisApi.list });
  const { data: profile } = useQuery({ queryKey: ['profile'], queryFn: profileApi.me });
  const unlocked = new Set(profile?.unlockedPOIs ?? []);
  return (
    <View className="flex-1 bg-ink">
      <MongoliaMap>
        {pois.filter(p => !p.hidden || unlocked.has(p.id)).map(p => (
          <POIPin key={p.id} poi={p} unlocked={unlocked.has(p.id)} onPress={() => { /* POISheet added in Task 3.3 */ }} />
        ))}
      </MongoliaMap>
    </View>
  );
}
