import { Image, View } from 'react-native';
import { Redirect } from 'expo-router';
import { MotiView } from 'moti';
import { useAuth } from '../src/hooks/useAuth';

// Native splash is configured with imageWidth=260 + ink background.
// This JS splash mirrors that exactly so the handoff is invisible,
// then the gold glow + a subtle scale pulse signal that the app is breathing.

export default function Index() {
  const { ready, authed } = useAuth();

  if (ready) {
    return <Redirect href={authed ? '/(tabs)/map' : '/(auth)/login'} />;
  }

  return (
    <View className="flex-1 bg-ink items-center justify-center">
      {/* Ambient gold glow behind logo */}
      <MotiView
        from={{ opacity: 0.05, scale: 0.85 }}
        animate={{ opacity: 0.22, scale: 1.05 }}
        transition={{ type: 'timing', duration: 1600, loop: true, repeatReverse: true }}
        style={{
          position: 'absolute',
          width: 360,
          height: 360,
          borderRadius: 180,
          backgroundColor: '#C5A059',
        }}
      />
      <Image
        source={require('../assets/images/logo.png')}
        style={{ width: 260, height: 173 }}
        resizeMode="contain"
        accessibilityIgnoresInvertColors
      />
    </View>
  );
}
