import { Tabs } from 'expo-router';
import { Map, Compass, Swords, Trophy, User } from 'lucide-react-native';
import { palette } from '../../src/theme/tokens';
import { t } from '../../src/i18n';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: palette.ink,
          borderTopColor: 'rgba(197, 160, 89, 0.18)',
          borderTopWidth: 1,
          height: 70,
          paddingTop: 8,
          paddingBottom: 12,
        },
        tabBarActiveTintColor: palette.gold,
        tabBarInactiveTintColor: palette.muted,
        tabBarLabelStyle: { fontFamily: 'SpaceGrotesk', fontSize: 11, marginTop: 2 },
      }}
    >
      <Tabs.Screen
        name="map"
        options={{
          title: t('tab.map'),
          tabBarIcon: ({ color, size }) => <Map color={color} size={size ?? 22} strokeWidth={2} />,
        }}
      />
      <Tabs.Screen
        name="journey"
        options={{
          title: t('tab.journey'),
          tabBarIcon: ({ color, size }) => <Compass color={color} size={size ?? 22} strokeWidth={2} />,
        }}
      />
      <Tabs.Screen
        name="guild"
        options={{
          title: t('tab.guild'),
          tabBarIcon: ({ color, size }) => <Swords color={color} size={size ?? 22} strokeWidth={2} />,
        }}
      />
      <Tabs.Screen
        name="leaderboard"
        options={{
          title: t('tab.board'),
          tabBarIcon: ({ color, size }) => <Trophy color={color} size={size ?? 22} strokeWidth={2} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: t('tab.you'),
          tabBarIcon: ({ color, size }) => <User color={color} size={size ?? 22} strokeWidth={2} />,
        }}
      />
    </Tabs>
  );
}
