import { Text, View, Image } from 'react-native';
import { BoardEntry } from '../../api/leaderboard';

export function BoardRow({ rank, e }: { rank: number; e: BoardEntry }) {
  const top = rank <= 3;
  return (
    <View className={`flex-row items-center gap-3 p-3 mx-4 my-1 rounded-2xl ${top ? 'bg-charcoal border border-gold' : 'bg-charcoal'}`}>
      <Text className={`font-heading w-8 ${top ? 'text-gold' : 'text-cream'}`}>#{rank}</Text>
      {e.avatarUrl ? (
        <Image source={{ uri: e.avatarUrl }} className="w-9 h-9 rounded-full" />
      ) : (
        <View className="w-9 h-9 rounded-full bg-gold/20" />
      )}
      <View className="flex-1">
        <Text className="text-cream font-heading">{e.username}</Text>
        <Text className="text-muted font-sans text-xs">{e.rank} · L{e.level}</Text>
      </View>
      <Text className="text-gold font-heading">{e.xp}</Text>
    </View>
  );
}
