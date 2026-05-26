import { Stack } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StatusBar } from 'expo-status-bar';

const qc = new QueryClient();

export default function RootLayout() {
  // Fonts are not yet bundled — useFonts on a non-existent file would crash.
  // For now, skip the loading gate; later phase adds the font files.
  return (
    <QueryClientProvider client={qc}>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#0A0A0A' } }} />
    </QueryClientProvider>
  );
}
