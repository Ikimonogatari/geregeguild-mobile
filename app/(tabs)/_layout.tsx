import { Tabs } from 'expo-router';
import { palette } from '../../src/theme/tokens';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarStyle: { backgroundColor: palette.ink, borderTopColor: '#22201C' },
      tabBarActiveTintColor: palette.gold,
      tabBarInactiveTintColor: palette.muted,
      tabBarLabelStyle: { fontFamily: 'SpaceGrotesk', fontSize: 11 },
    }}>
      <Tabs.Screen name="map" options={{ title: 'Map' }} />
      <Tabs.Screen name="journey" options={{ title: 'Journey' }} />
      <Tabs.Screen name="guild" options={{ title: 'Guild' }} />
      <Tabs.Screen name="leaderboard" options={{ title: 'Board' }} />
      <Tabs.Screen name="profile" options={{ title: 'You' }} />
    </Tabs>
  );
}
