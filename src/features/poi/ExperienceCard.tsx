import { Text, View, Image } from 'react-native';
import { MotiView } from 'moti';
import { POIExperience } from '../../api/poiExperiences';

function initials(name: string): string {
  return name
    .split(/\s+/).filter(Boolean).slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '').join('') || name[0]?.toUpperCase() || '?';
}

function timeAgo(iso: string): string {
  const ms = Date.now() - new Date(iso).getTime();
  if (ms < 60_000) return 'just now';
  if (ms < 3_600_000) return `${Math.floor(ms / 60_000)}m ago`;
  if (ms < 86_400_000) return `${Math.floor(ms / 3_600_000)}h ago`;
  return `${Math.floor(ms / 86_400_000)}d ago`;
}

export function ExperienceCard({ exp, index = 0 }: { exp: POIExperience; index?: number }) {
  return (
    <MotiView
      from={{ opacity: 0, translateY: 6 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 300, delay: Math.min(index * 50, 300) }}
      className="bg-charcoal rounded-2xl p-4 my-1.5 border border-gold/10"
    >
      <View className="flex-row items-center gap-3 mb-2">
        {exp.user.avatarUrl ? (
          <Image
            source={{ uri: exp.user.avatarUrl }}
            style={{ width: 32, height: 32, borderRadius: 16, borderWidth: 1.5, borderColor: '#C5A059' }}
            accessibilityIgnoresInvertColors
          />
        ) : (
          <View
            style={{ width: 32, height: 32, borderRadius: 16, borderWidth: 1.5, borderColor: '#C5A059' }}
            className="bg-ink items-center justify-center"
          >
            <Text className="text-gold font-heading text-[10px]">{initials(exp.user.username)}</Text>
          </View>
        )}
        <View className="flex-1">
          <Text className="text-cream font-heading text-sm">{exp.user.username}</Text>
          <Text className="text-muted font-sans text-[10px]">{exp.user.rank} · {timeAgo(exp.createdAt)}</Text>
        </View>
        <View className="px-1.5 py-0.5 rounded-full bg-gold/15 border border-gold/30">
          <Text className="text-gold font-heading text-[10px]">+{exp.karmaAwarded}</Text>
        </View>
      </View>
      <Text className="text-cream font-sans text-sm leading-5">{exp.text}</Text>
    </MotiView>
  );
}
