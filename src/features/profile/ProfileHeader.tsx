import { Image, Text, View } from 'react-native';
import { KarmaBar } from '../../components/KarmaBar';
import { Profile } from '../../api/types';

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('') || name[0]?.toUpperCase() || '?';
}

export function ProfileHeader({ p }: { p: Profile }) {
  return (
    <View className="bg-charcoal rounded-3xl p-5 gap-4 border border-gold/15">
      <View className="flex-row items-center gap-4">
        {p.avatarUrl ? (
          <Image
            source={{ uri: p.avatarUrl }}
            style={{ width: 56, height: 56, borderRadius: 28, borderWidth: 2, borderColor: '#C5A059' }}
            accessibilityIgnoresInvertColors
          />
        ) : (
          <View
            className="items-center justify-center"
            style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: '#22201C', borderWidth: 2, borderColor: '#C5A059' }}
          >
            <Text className="text-gold font-heading text-lg">{initials(p.username)}</Text>
          </View>
        )}
        <View className="flex-1">
          <Text className="text-cream font-heading text-xl">{p.username}</Text>
          <View className="flex-row gap-2 mt-0.5">
            <View className="px-2 py-0.5 rounded-full bg-gold/15 border border-gold/40">
              <Text className="text-gold font-sans text-xs">L{p.level}</Text>
            </View>
            <View className="px-2 py-0.5 rounded-full bg-charcoal border border-gold/30">
              <Text className="text-gold font-sans text-xs">{p.rank}</Text>
            </View>
          </View>
        </View>
        <View className="items-end">
          <Text className="text-gold font-heading text-2xl">{p.xp}</Text>
          <Text className="text-muted font-sans text-[10px] tracking-widest uppercase">karma</Text>
        </View>
      </View>
      <KarmaBar xp={p.xp} level={p.level} />
    </View>
  );
}
