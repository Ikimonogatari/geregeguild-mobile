import { Image, Text, View } from 'react-native';
import { MotiView } from 'moti';
import { Crown, Medal } from 'lucide-react-native';
import { BoardEntry } from '../../api/leaderboard';

function initials(name: string): string {
  return name
    .split(/\s+/).filter(Boolean).slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '').join('') || name[0]?.toUpperCase() || '?';
}

interface SpotProps {
  rank: 1 | 2 | 3;
  entry?: BoardEntry;
}

const SIZES = { 1: 84, 2: 68, 3: 68 } as const;
const HEIGHTS = { 1: 96, 2: 64, 3: 48 } as const;
const TIER_COLORS = { 1: '#C5A059', 2: '#B8B8B8', 3: '#A36C2A' } as const;
const DELAYS = { 1: 200, 2: 100, 3: 100 } as const;

function PodiumSpot({ rank, entry }: SpotProps) {
  const ringSize = SIZES[rank];
  const tier = TIER_COLORS[rank];

  return (
    <View className="items-center" style={{ flex: 1 }}>
      <MotiView
        from={{ opacity: 0, translateY: 12 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: 'timing', duration: 500, delay: DELAYS[rank] }}
        className="items-center"
      >
        {rank === 1 && (
          <Crown color={tier} size={22} strokeWidth={2.2} style={{ marginBottom: 4 }} />
        )}
        {rank === 1 ? null : (
          <Medal color={tier} size={18} strokeWidth={2.2} style={{ marginBottom: 4 }} />
        )}

        <View
          style={{
            width: ringSize, height: ringSize, borderRadius: ringSize / 2,
            borderWidth: 2.5, borderColor: tier,
            backgroundColor: '#1A1A1A',
            alignItems: 'center', justifyContent: 'center',
          }}
        >
          {entry?.avatarUrl ? (
            <Image
              source={{ uri: entry.avatarUrl }}
              style={{ width: ringSize - 8, height: ringSize - 8, borderRadius: (ringSize - 8) / 2 }}
              accessibilityIgnoresInvertColors
            />
          ) : (
            <Text className="text-gold font-heading" style={{ fontSize: rank === 1 ? 22 : 18 }}>
              {entry ? initials(entry.username) : '—'}
            </Text>
          )}
        </View>

        <Text
          className="text-cream font-heading mt-2"
          style={{ fontSize: rank === 1 ? 14 : 12 }}
          numberOfLines={1}
        >
          {entry?.username ?? '—'}
        </Text>
        <Text className="text-gold font-heading text-base">
          {entry ? entry.xp : '—'}
        </Text>
      </MotiView>

      <MotiView
        from={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ type: 'timing', duration: 400, delay: DELAYS[rank] + 200 }}
        style={{
          width: '70%', height: HEIGHTS[rank], marginTop: 12, borderRadius: 12,
          backgroundColor: '#1A1A1A',
          borderTopWidth: 3, borderTopColor: tier,
          alignItems: 'center', justifyContent: 'flex-start', paddingTop: 8,
          transformOrigin: 'bottom',
        }}
      >
        <Text className="font-heading" style={{ color: tier, fontSize: 22 }}>
          #{rank}
        </Text>
      </MotiView>
    </View>
  );
}

export function Podium({ entries }: { entries: BoardEntry[] }) {
  const top1 = entries[0];
  const top2 = entries[1];
  const top3 = entries[2];

  if (!top1) return null;

  return (
    <View className="flex-row items-end px-4 py-4 gap-2">
      <PodiumSpot rank={2} entry={top2} />
      <PodiumSpot rank={1} entry={top1} />
      <PodiumSpot rank={3} entry={top3} />
    </View>
  );
}
