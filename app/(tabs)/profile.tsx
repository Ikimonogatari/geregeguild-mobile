import { useQuery } from '@tanstack/react-query';
import { ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { profileApi } from '../../src/api/profile';
import { ProfileHeader } from '../../src/features/profile/ProfileHeader';
import { FriendList } from '../../src/features/friends/FriendList';
import { FriendInvite } from '../../src/features/friends/FriendInvite';
import { Button } from '../../src/components/Button';
import { useAuth } from '../../src/hooks/useAuth';

export default function Profile() {
  const router = useRouter();
  const { data: p } = useQuery({ queryKey: ['profile'], queryFn: profileApi.me });
  const { logout } = useAuth();
  if (!p) return <View className="flex-1 bg-ink" />;
  return (
    <ScrollView className="flex-1 bg-ink" contentContainerStyle={{ padding: 16, gap: 16 }}>
      <ProfileHeader p={p} />
      <FriendList />
      <FriendInvite />
      <Button
        label="Log out"
        onPress={async () => { await logout(); router.replace('/(auth)/login' as any); }}
        variant="secondary"
      />
    </ScrollView>
  );
}
