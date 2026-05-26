import { Redirect } from 'expo-router';
import { useAuth } from '../src/hooks/useAuth';
import { View } from 'react-native';
export default function Index() {
  const { ready, authed } = useAuth();
  if (!ready) return <View className="flex-1 bg-ink" />;
  return <Redirect href={authed ? '/(tabs)/map' : '/(auth)/login'} />;
}
