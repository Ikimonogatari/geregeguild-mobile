import { Text, View, Image } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { MotiView } from 'moti';
import { Users, MessageSquare, Footprints, Crown, History } from 'lucide-react-native';
import { poiExperiencesApi } from '../../api/poiExperiences';

function initials(name: string): string {
  return name
    .split(/\s+/).filter(Boolean).slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '').join('') || name[0]?.toUpperCase() || '?';
}

function timeAgo(iso: string): string {
  const ms = Date.now() - new Date(iso).getTime();
  if (ms < 60_000) return 'just now';
  if (ms < 3_600_000) return `${Math.floor(ms / 60_000)}m`;
  if (ms < 86_400_000) return `${Math.floor(ms / 3_600_000)}h`;
  return `${Math.floor(ms / 86_400_000)}d`;
}

function StatTile({ icon, label, value }: { icon: React.ReactNode; label: string; value: number | string }) {
  return (
    <View className="flex-1 bg-charcoal rounded-2xl p-3 gap-1 border border-gold/15">
      <View className="flex-row items-center gap-1.5">
        {icon}
        <Text className="text-muted font-sans text-[9px] tracking-widest uppercase">{label}</Text>
      </View>
      <Text className="text-cream font-heading text-xl">{value}</Text>
    </View>
  );
}

export function POIStats({ poiId }: { poiId: string }) {
  const { data, isLoading } = useQuery({
    queryKey: ['poi', poiId, 'stats'],
    queryFn: () => poiExperiencesApi.stats(poiId),
  });

  if (isLoading || !data) {
    return (
      <View className="px-1 py-6 items-center">
        <Text className="text-muted font-sans text-xs">Loading…</Text>
      </View>
    );
  }

  return (
    <View className="gap-4 pb-2">
      {/* 3 stat tiles */}
      <View className="flex-row gap-2">
        <StatTile
          icon={<Footprints color="#C5A059" size={12} strokeWidth={2.4} />}
          label="Visits"
          value={data.visitCount}
        />
        <StatTile
          icon={<Users color="#C5A059" size={12} strokeWidth={2.4} />}
          label="Visitors"
          value={data.uniqueVisitors}
        />
        <StatTile
          icon={<MessageSquare color="#C5A059" size={12} strokeWidth={2.4} />}
          label="Posts"
          value={data.experienceCount}
        />
      </View>

      {/* Top contributors */}
      <View>
        <View className="flex-row items-center gap-2 mb-2">
          <Crown color="#C5A059" size={14} strokeWidth={2.4} />
          <Text className="text-cream font-heading text-sm">Top contributors</Text>
        </View>
        {data.topContributors.length === 0 ? (
          <Text className="text-muted font-sans text-xs px-2">No one has earned karma here yet.</Text>
        ) : (
          <View className="gap-1.5">
            {data.topContributors.map((c, i) => (
              <MotiView
                key={c.id}
                from={{ opacity: 0, translateX: 6 }}
                animate={{ opacity: 1, translateX: 0 }}
                transition={{ type: 'timing', duration: 250, delay: i * 60 }}
                className="bg-charcoal rounded-xl p-2.5 flex-row items-center gap-2.5 border border-gold/10"
              >
                <Text className="text-gold font-heading text-xs w-5 text-center">#{i + 1}</Text>
                {c.avatarUrl ? (
                  <Image
                    source={{ uri: c.avatarUrl }}
                    style={{ width: 28, height: 28, borderRadius: 14, borderWidth: 1.5, borderColor: '#C5A059' }}
                    accessibilityIgnoresInvertColors
                  />
                ) : (
                  <View
                    style={{ width: 28, height: 28, borderRadius: 14, borderWidth: 1.5, borderColor: '#C5A059' }}
                    className="bg-ink items-center justify-center"
                  >
                    <Text className="text-gold font-heading text-[9px]">{initials(c.username)}</Text>
                  </View>
                )}
                <View className="flex-1">
                  <Text className="text-cream font-heading text-xs">{c.username}</Text>
                  <Text className="text-muted font-sans text-[10px]">{c.rank}</Text>
                </View>
                <Text className="text-gold font-heading text-sm">{c.karmaHere}</Text>
              </MotiView>
            ))}
          </View>
        )}
      </View>

      {/* Recent visitors */}
      <View>
        <View className="flex-row items-center gap-2 mb-2">
          <History color="#C5A059" size={14} strokeWidth={2.4} />
          <Text className="text-cream font-heading text-sm">Recent visitors</Text>
        </View>
        {data.recentVisitors.length === 0 ? (
          <Text className="text-muted font-sans text-xs px-2">No visitors yet — be the first.</Text>
        ) : (
          <View className="flex-row flex-wrap gap-2">
            {data.recentVisitors.map((v, i) => (
              <View
                key={`${v.username}-${i}`}
                className="bg-charcoal rounded-full pl-1 pr-2.5 py-1 flex-row items-center gap-1.5 border border-gold/10"
              >
                {v.avatarUrl ? (
                  <Image
                    source={{ uri: v.avatarUrl }}
                    style={{ width: 20, height: 20, borderRadius: 10 }}
                    accessibilityIgnoresInvertColors
                  />
                ) : (
                  <View
                    style={{ width: 20, height: 20, borderRadius: 10 }}
                    className="bg-ink items-center justify-center"
                  >
                    <Text className="text-gold font-heading text-[8px]">{initials(v.username)}</Text>
                  </View>
                )}
                <Text className="text-cream font-sans text-[11px]">{v.username}</Text>
                <Text className="text-muted font-sans text-[10px]">·{timeAgo(v.visitedAt)}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}
