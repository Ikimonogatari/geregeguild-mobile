import '../global.css';
import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { Celebration } from '../src/components/Celebration';
import { SeasonCloseCard } from '../src/features/leaderboard/SeasonCloseCard';
import { OfflineFlusher } from '../src/features/check-in/OfflineFlusher';

// Keep the native splash up until JS is mounted and React Query is ready.
SplashScreen.preventAutoHideAsync().catch(() => {});

// Smooth fade to JS so the transition is invisible.
SplashScreen.setOptions({ duration: 350, fade: true });

const qc = new QueryClient();

export default function RootLayout() {
  useEffect(() => {
    // tiny delay lets the first frame paint so the fade lands on real content,
    // not a black flash. Then hide the native splash.
    const handle = setTimeout(() => {
      SplashScreen.hideAsync().catch(() => {});
    }, 80);
    return () => clearTimeout(handle);
  }, []);

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={qc}>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#0A0A0A' } }} />
        <OfflineFlusher />
        <Celebration />
        <SeasonCloseCard />
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
