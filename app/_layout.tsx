import '../global.css';
import { Stack } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Celebration } from '../src/components/Celebration';
import { SeasonCloseCard } from '../src/features/leaderboard/SeasonCloseCard';
import { OfflineFlusher } from '../src/features/check-in/OfflineFlusher';

const qc = new QueryClient();

export default function RootLayout() {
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
