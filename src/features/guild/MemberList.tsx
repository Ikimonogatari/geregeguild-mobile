import { Text, View } from 'react-native';
import { GuildMember } from '../../api/types';

export function MemberList({ members }: { members: GuildMember[] }) {
  return (
    <View className="gap-2">
      {members.map(m => (
        <View key={m.id} className="flex-row justify-between items-center bg-charcoal rounded-2xl p-3">
          <View>
            <Text className="text-cream font-heading">{m.username}</Text>
            <Text className="text-muted font-sans text-xs">{m.rank}{m.guildRole === 'owner' ? ' · owner' : m.guildRole === 'officer' ? ' · officer' : ''}</Text>
          </View>
          <Text className="text-gold font-heading">{m.xp}</Text>
        </View>
      ))}
    </View>
  );
}
