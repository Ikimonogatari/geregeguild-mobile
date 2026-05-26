import { Pressable, Text } from 'react-native';
import * as Haptics from 'expo-haptics';

type Variant = 'primary' | 'secondary' | 'ghost';

export function Button({
  label, onPress, disabled, variant = 'primary', accessibilityLabel,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: Variant;
  accessibilityLabel?: string;
}) {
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
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: !!disabled }}
      onPress={() => { if (disabled) return; Haptics.selectionAsync()?.catch(() => {}); onPress(); }}
      className={`${base} ${styles} ${disabled ? 'opacity-40' : 'active:opacity-80'}`}
    >
      <Text className={textStyles}>{label}</Text>
    </Pressable>
  );
}
