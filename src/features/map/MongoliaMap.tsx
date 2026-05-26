import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { PROVIDER_DEFAULT, UrlTile } from 'react-native-maps';

// Center on Mongolia.
const MONGOLIA = { latitude: 46.86, longitude: 103.84, latitudeDelta: 12, longitudeDelta: 18 };

// IMPORTANT: Expo Go on Android no longer ships a bundled Google Maps key, so
// `provider={PROVIDER_GOOGLE}` renders blank white tiles. We use the default
// provider with `mapType="none"` and overlay OpenStreetMap tiles via UrlTile —
// this works in Expo Go on both iOS and Android without any API key, with no
// platform-specific code paths.

const OSM_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

export function MongoliaMap({ children }: { children?: ReactNode }) {
  return (
    <View style={StyleSheet.absoluteFill}>
      <MapView
        style={StyleSheet.absoluteFill}
        provider={PROVIDER_DEFAULT}
        mapType="none"
        initialRegion={MONGOLIA}
        showsUserLocation
        showsMyLocationButton={false}
        showsCompass={false}
        loadingEnabled
        loadingBackgroundColor="#0A0A0A"
        loadingIndicatorColor="#C5A059"
        rotateEnabled={false}
        pitchEnabled={false}
      >
        <UrlTile
          urlTemplate={OSM_URL}
          maximumZ={19}
          flipY={false}
          tileSize={256}
          shouldReplaceMapContent
        />
        {children}
      </MapView>
    </View>
  );
}
