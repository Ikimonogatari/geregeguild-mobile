import { ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import MapView, { PROVIDER_DEFAULT, PROVIDER_GOOGLE } from 'react-native-maps';
import mapStyle from '../../../assets/map/map-style.json';

// Center on Mongolia.
const MONGOLIA = { latitude: 46.86, longitude: 103.84, latitudeDelta: 12, longitudeDelta: 18 };

// On Android we use Google (works in Expo Go via Expo's bundled key).
// On iOS we default to Apple Maps so the app shows tiles in Expo Go without a
// Google Maps SDK setup. Both render the same content; only the tile vendor differs.
const PROVIDER = Platform.OS === 'android' ? PROVIDER_GOOGLE : PROVIDER_DEFAULT;

// customMapStyle only applies when using PROVIDER_GOOGLE. We only pass it if the
// style array is non-empty — an empty array can cause some versions of react-native-maps
// to render blank tiles.
const hasCustomStyle = Array.isArray(mapStyle) && (mapStyle as unknown[]).length > 0;

export function MongoliaMap({ children }: { children?: ReactNode }) {
  return (
    <View style={StyleSheet.absoluteFill}>
      <MapView
        style={StyleSheet.absoluteFill}
        provider={PROVIDER}
        initialRegion={MONGOLIA}
        showsUserLocation
        showsMyLocationButton={false}
        showsCompass={false}
        loadingEnabled
        loadingBackgroundColor="#0A0A0A"
        loadingIndicatorColor="#C5A059"
        {...(hasCustomStyle ? { customMapStyle: mapStyle as any } : {})}
      >
        {children}
      </MapView>
    </View>
  );
}
