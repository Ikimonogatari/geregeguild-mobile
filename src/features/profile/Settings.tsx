import { Text, View } from 'react-native';

export function Settings() {
  return (
    <View className="flex-1 bg-ink p-6" style={{ gap: 16 }}>
      <Text className="text-cream font-heading text-xl">Settings</Text>
      <View className="bg-charcoal rounded-2xl p-4" style={{ gap: 4 }}>
        <Text className="text-muted font-sans text-xs">Version</Text>
        <Text className="text-cream font-sans">0.1.0</Text>
      </View>
      <Text className="text-muted font-sans text-xs">
        Theme: dark by default. Language follows system locale.
      </Text>
    </View>
  );
}
