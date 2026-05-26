import { Tabs } from 'expo-router';
import { palette } from '../../src/theme/tokens';
import { t } from '../../src/i18n';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarStyle: { backgroundColor: palette.ink, borderTopColor: '#22201C' },
      tabBarActiveTintColor: palette.gold,
      tabBarInactiveTintColor: palette.muted,
      tabBarLabelStyle: { fontFamily: 'SpaceGrotesk', fontSize: 11 },
    }}>
      <Tabs.Screen name="map" options={{ title: t('tab.map') }} />
      <Tabs.Screen name="journey" options={{ title: t('tab.journey') }} />
      <Tabs.Screen name="guild" options={{ title: t('tab.guild') }} />
      <Tabs.Screen name="leaderboard" options={{ title: t('tab.board') }} />
      <Tabs.Screen name="profile" options={{ title: t('tab.you') }} />
    </Tabs>
  );
}
