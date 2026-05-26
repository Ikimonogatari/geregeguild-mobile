import { Image, Text, View } from 'react-native';
import { Redirect } from 'expo-router';
import { MotiView } from 'moti';
import { useAuth } from '../src/hooks/useAuth';

export default function Index() {
  const { ready, authed } = useAuth();

  if (ready) {
    return <Redirect href={authed ? '/(tabs)/map' : '/(auth)/login'} />;
  }

  return (
    <View className="flex-1 bg-ink items-center justify-center px-8">
      <MotiView
        from={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'timing', duration: 700 }}
        className="items-center"
      >
        <Image
          source={require('../assets/images/logo.png')}
          style={{ width: 280, height: 187 }}
          resizeMode="contain"
          accessibilityIgnoresInvertColors
        />
      </MotiView>
      <MotiView
        from={{ opacity: 0, translateY: 8 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: 'timing', duration: 700, delay: 300 }}
        className="mt-6"
      >
        <Text className="text-muted font-sans text-xs tracking-widest uppercase text-center">
          Journeys rooted in heritage
        </Text>
      </MotiView>
      <MotiView
        from={{ opacity: 0.2 }}
        animate={{ opacity: 1 }}
        transition={{ type: 'timing', duration: 700, loop: true, repeatReverse: true }}
        className="absolute bottom-16"
      >
        <View className="w-1.5 h-1.5 rounded-full bg-gold" />
      </MotiView>
    </View>
  );
}
