import { Pressable, Text, View } from 'react-native';

const SCOPES = ['global', 'friends', 'guild', 'province'] as const;
const WINDOWS = ['season', 'alltime'] as const;

type Scope = typeof SCOPES[number];
type Window = typeof WINDOWS[number];

export function LeaderboardTabs({
  scope, window: win, onChange,
}: { scope: Scope; window: Window; onChange: (s: Scope, w: Window) => void }) {
  return (
    <View className="gap-2 p-4">
      <View className="flex-row gap-2 flex-wrap">
        {SCOPES.map(s => (
          <Pressable
            key={s}
            onPress={() => onChange(s, win)}
            className={`px-3 py-1 rounded-full border ${scope === s ? 'bg-gold border-gold' : 'border-muted'}`}
          >
            <Text className={`font-sans text-xs ${scope === s ? 'text-charcoal' : 'text-cream'}`}>{s}</Text>
          </Pressable>
        ))}
      </View>
      <View className="flex-row gap-2">
        {WINDOWS.map(w => (
          <Pressable
            key={w}
            onPress={() => onChange(scope, w)}
            className={`px-3 py-1 rounded-full border ${win === w ? 'bg-gold border-gold' : 'border-muted'}`}
          >
            <Text className={`font-sans text-xs ${win === w ? 'text-charcoal' : 'text-cream'}`}>{w}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
