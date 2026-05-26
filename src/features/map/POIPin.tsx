import { Marker } from 'react-native-maps';
import { View } from 'react-native';
import { POI } from '../../api/types';

export function POIPin({ poi, unlocked, onPress }: { poi: POI; unlocked: boolean; onPress: () => void }) {
  return (
    <Marker
      coordinate={{ latitude: poi.latitude, longitude: poi.longitude }}
      onPress={onPress}
      tracksViewChanges={false}
      title={poi.name}
      description={unlocked ? 'Unlocked' : 'Locked'}
    >
      <View
        accessibilityLabel={`${poi.name} ${unlocked ? 'unlocked' : 'locked'}`}
        className={`w-7 h-7 rounded-full border-2 ${unlocked ? 'bg-gold border-gold-soft' : 'border-gold bg-charcoal'}`}
      />
    </Marker>
  );
}
