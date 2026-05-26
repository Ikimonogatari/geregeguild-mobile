import { useQuery } from '@tanstack/react-query';
import { ScrollView, View, Text, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { profileApi } from '../../src/api/profile';
import { ProfileHeader } from '../../src/features/profile/ProfileHeader';
import { FriendList } from '../../src/features/friends/FriendList';
import { FriendInvite } from '../../src/features/friends/FriendInvite';
import { Button } from '../../src/components/Button';
import { useAuth } from '../../src/hooks/useAuth';

const aboutLinks = [
  { label: 'Our story', href: '/profile/about' },
  { label: 'The experience', href: '/profile/experience' },
  { label: 'Gallery', href: '/profile/gallery' },
  { label: 'Reviews', href: '/profile/reviews' },
  { label: 'Settings', href: '/profile/settings' },
] as const;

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
      <View style={{ gap: 8 }}>
        <Text className="text-cream font-heading text-lg">About Gerege Guild</Text>
        {aboutLinks.map((item) => (
          <Pressable
            key={item.label}
            onPress={() => { Haptics.selectionAsync()?.catch(() => {}); router.push(item.href as any); }}
            accessibilityLabel={item.label}
            className="bg-charcoal rounded-2xl p-4 flex-row justify-between items-center"
          >
            <Text className="text-cream font-heading">{item.label}</Text>
            <Text className="text-gold font-sans">›</Text>
          </Pressable>
        ))}
      </View>
      <Button
        label="Log out"
        onPress={async () => { await logout(); router.replace('/(auth)/login' as any); }}
        variant="secondary"
      />
    </ScrollView>
  );
}
