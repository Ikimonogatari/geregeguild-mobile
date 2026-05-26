import { Stack } from 'expo-router';
import { Settings } from '../../src/features/profile/Settings';

export default function SettingsScreen() {
  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'Settings',
          headerStyle: { backgroundColor: '#0A0A0A' },
          headerTintColor: '#C5A059',
        }}
      />
      <Settings />
    </>
  );
}
