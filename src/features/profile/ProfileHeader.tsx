import { Image, Text, View } from 'react-native';
import { KarmaBar } from '../../components/KarmaBar';
import { Profile } from '../../api/types';

export function ProfileHeader({ p }: { p: Profile }) {
  return (
    <View className="bg-charcoal rounded-3xl p-5 gap-4">
      <View className="flex-row items-center gap-3">
        {p.avatarUrl ? (
          <Image source={{ uri: p.avatarUrl }} className="w-14 h-14 rounded-full" />
        ) : (
          <View className="w-14 h-14 rounded-full bg-gold/20" />
        )}
        <View>
          <Text className="text-cream font-heading text-xl">{p.username}</Text>
          <Text className="text-gold font-sans text-sm">{p.rank}</Text>
        </View>
      </View>
      <KarmaBar xp={p.xp} level={p.level} />
    </View>
  );
}
