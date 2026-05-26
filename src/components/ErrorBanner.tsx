import { View, Text, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';

export function ErrorBanner({
  message = 'Something went wrong.',
  onRetry,
}: { message?: string; onRetry?: () => void }) {
  return (
    <View className="mx-4 my-2 p-4 rounded-2xl bg-charcoal border border-danger flex-row justify-between items-center">
      <Text className="text-danger font-sans text-sm flex-1">{message}</Text>
      {onRetry && (
        <Pressable
          onPress={() => { Haptics.selectionAsync()?.catch(() => {}); onRetry(); }}
          accessibilityLabel="Retry"
          className="ml-3 px-3 py-1 rounded-full border border-gold"
        >
          <Text className="text-gold font-sans text-xs">Retry</Text>
        </Pressable>
      )}
    </View>
  );
}
