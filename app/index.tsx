import { Image, View } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/hooks/useAuth';

export default function Index() {
  const { ready, authed } = useAuth();

  if (ready) {
    return <Redirect href={authed ? '/(tabs)/map' : '/(auth)/login'} />;
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#0A0A0A', alignItems: 'center', justifyContent: 'center' }}>
      <Image
        source={require('../assets/images/logo.png')}
        style={{ width: 240, height: 160 }}
        resizeMode="contain"
        accessibilityIgnoresInvertColors
      />
    </View>
  );
}
