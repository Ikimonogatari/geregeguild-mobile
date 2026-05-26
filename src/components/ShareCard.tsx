import { View, Text, Image } from 'react-native';
import { forwardRef, ReactNode } from 'react';
import { CheckInResult } from '../api/types';

export interface ShareCardProps {
  username: string;
  rank: string;
  result: CheckInResult;
}

export const ShareCard = forwardRef<View, ShareCardProps>(({ username, rank, result }, ref) => {
  return (
    <View
      ref={ref}
      collapsable={false}
      style={{ width: 360, height: 640 }}
      className="bg-ink p-6 justify-between border-2 border-gold rounded-3xl"
    >
      <View>
        <Text className="text-gold font-heading text-2xl">Gerege Guild</Text>
        <Text className="text-muted font-sans text-xs mt-1">{rank} · {username}</Text>
      </View>
      {!!result.poi.imageUrl && (
        <Image source={{ uri: result.poi.imageUrl }} className="w-full h-60 rounded-2xl" />
      )}
      <View className="gap-2">
        <Text className="text-cream font-heading text-3xl">{result.poi.name}</Text>
        <Text className="text-gold font-heading text-xl">+{result.pointsEarned} karma</Text>
        <Text className="text-muted font-sans text-xs" numberOfLines={3}>{result.lore}</Text>
      </View>
    </View>
  );
}) as unknown as (props: ShareCardProps & { ref?: React.Ref<View> }) => ReactNode;

// keep displayName for devtools
(ShareCard as any).displayName = 'ShareCard';
