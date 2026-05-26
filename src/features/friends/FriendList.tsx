import { useQuery } from '@tanstack/react-query';
import { Text, View } from 'react-native';
import { friendsApi } from '../../api/friends';

export function FriendList() {
  const { data: friends = [], isLoading } = useQuery({ queryKey: ['friends'], queryFn: friendsApi.list });
  if (isLoading) return null;
  return (
    <View className="gap-2">
      <Text className="text-cream font-heading text-lg">Friends ({friends.length})</Text>
      {friends.length === 0 ? (
        <Text className="text-muted font-sans">No friends yet — share an invite link.</Text>
      ) : (
        friends.map(f => (
          <View key={f.id} className="flex-row justify-between items-center bg-charcoal rounded-2xl p-3">
            <View>
              <Text className="text-cream font-heading">{f.username}</Text>
              <Text className="text-muted font-sans text-xs">{f.rank}</Text>
            </View>
            <Text className="text-gold font-heading">{f.xp}</Text>
          </View>
        ))
      )}
    </View>
  );
}
