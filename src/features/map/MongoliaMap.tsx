import MapView, { PROVIDER_GOOGLE } from 'react-native-maps';
import mapStyle from '../../../assets/map/map-style.json';
import { ReactNode } from 'react';

const MONGOLIA = { latitude: 46.86, longitude: 103.84, latitudeDelta: 12, longitudeDelta: 18 };

export function MongoliaMap({ children }: { children?: ReactNode }) {
  return (
    <MapView
      style={{ flex: 1 }}
      provider={PROVIDER_GOOGLE}
      initialRegion={MONGOLIA}
      customMapStyle={mapStyle as any}
      showsUserLocation
      showsMyLocationButton={false}>
      {children}
    </MapView>
  );
}
