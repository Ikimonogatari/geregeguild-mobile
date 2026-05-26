import { ActivityIndicator, Image, View } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/hooks/useAuth';
import { palette } from '../src/theme/tokens';

export default function Index() {
  const { ready, authed } = useAuth();

  if (ready) {
    return <Redirect href={authed ? '/(tabs)/map' : '/(auth)/login'} />;
  }

  return (
    <View className="flex-1 bg-ink items-center justify-center">
      <Image
        source={require('../assets/images/logo.png')}
        style={{ width: 240, height: 160 }}
        resizeMode="contain"
        accessibilityIgnoresInvertColors
      />
      <ActivityIndicator
        color={palette.gold}
        size="small"
        style={{ marginTop: 32 }}
      />
    </View>
  );
}
