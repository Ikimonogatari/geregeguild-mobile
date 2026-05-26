import { View } from 'react-native';
import { ReactNode } from 'react';

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <View className={`bg-charcoal rounded-2xl p-4 border border-gold/10 ${className}`}>{children}</View>;
}
