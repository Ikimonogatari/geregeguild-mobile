import { View, Text } from 'react-native';
import { Button } from './Button';

export function EmptyState({
  title, cta, onPress,
}: { title: string; cta?: string; onPress?: () => void }) {
  return (
    <View className="flex-1 items-center justify-center p-6 gap-4">
      <Text className="text-cream font-heading text-xl text-center">{title}</Text>
      {cta && onPress && <Button label={cta} onPress={onPress} variant="secondary" />}
    </View>
  );
}
