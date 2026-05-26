import { Pressable, Text } from 'react-native';
import * as Haptics from 'expo-haptics';

type Variant = 'primary' | 'secondary' | 'ghost';

export function Button({
  label, onPress, disabled, variant = 'primary',
}: { label: string; onPress: () => void; disabled?: boolean; variant?: Variant }) {
  const base = 'h-12 px-5 rounded-2xl items-center justify-center';
  const styles = {
    primary:   'bg-gold',
    secondary: 'border border-gold',
    ghost:     '',
  }[variant];
  const textStyles = {
    primary:   'text-charcoal font-heading text-base',
    secondary: 'text-gold font-heading text-base',
    ghost:     'text-gold font-sans text-sm',
  }[variant];
  return (
    <Pressable
      onPress={() => { if (disabled) return; Haptics.selectionAsync(); onPress(); }}
      className={`${base} ${styles} ${disabled ? 'opacity-40' : 'active:opacity-80'}`}>
      <Text className={textStyles}>{label}</Text>
    </Pressable>
  );
}
