import { Text, View, Image } from 'react-native';
import { BoardEntry } from '../../api/leaderboard';

function initials(name: string): string {
  return name
    .split(/\s+/).filter(Boolean).slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '').join('') || name[0]?.toUpperCase() || '?';
}

export function BoardRow({
  rank,
  e,
  highlight,
}: {
  rank: number;
  e: BoardEntry;
  highlight?: boolean;
}) {
  const topTen = rank <= 10;
  const wrapperClass = highlight
    ? 'bg-gold/12 border-2 border-gold'
    : topTen
      ? 'bg-charcoal border border-gold/30'
      : 'bg-charcoal border border-gold/8';

  return (
    <View className={`flex-row items-center gap-3 p-3 mx-4 my-1 rounded-2xl ${wrapperClass}`}>
      {/* rank number */}
      <View
        style={{ width: 36, alignItems: 'center', justifyContent: 'center' }}
        className={topTen ? 'bg-gold/20 rounded-xl py-1 border border-gold/40' : ''}
      >
        <Text
          className={`font-heading ${topTen ? 'text-gold text-sm' : 'text-muted text-xs'}`}
        >
          {rank}
        </Text>
      </View>

      {/* avatar */}
      {e.avatarUrl ? (
        <Image
          source={{ uri: e.avatarUrl }}
          style={{ width: 40, height: 40, borderRadius: 20, borderWidth: 1.5, borderColor: '#C5A059' }}
          accessibilityIgnoresInvertColors
        />
      ) : (
        <View
          style={{ width: 40, height: 40, borderRadius: 20, borderWidth: 1.5, borderColor: '#C5A059' }}
          className="bg-ink items-center justify-center"
        >
          <Text className="text-gold font-heading text-xs">{initials(e.username)}</Text>
        </View>
      )}

      {/* name + rank */}
      <View className="flex-1">
        <View className="flex-row items-center gap-2">
          <Text className="text-cream font-heading" numberOfLines={1}>{e.username}</Text>
          {highlight && (
            <View className="px-1.5 py-0.5 rounded-full bg-gold">
              <Text className="text-charcoal font-heading text-[9px] tracking-widest uppercase">You</Text>
            </View>
          )}
        </View>
        <Text className="text-muted font-sans text-xs">{e.rank} · L{e.level}</Text>
      </View>

      {/* xp */}
      <View className="items-end">
        <Text className="text-gold font-heading text-base">{e.xp}</Text>
        <Text className="text-muted font-sans text-[9px] tracking-widest uppercase">karma</Text>
      </View>
    </View>
  );
}
