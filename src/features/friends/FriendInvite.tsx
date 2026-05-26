import { Share } from 'react-native';
import { useMutation } from '@tanstack/react-query';
import { Button } from '../../components/Button';
import { friendsApi } from '../../api/friends';

export function FriendInvite() {
  const m = useMutation({
    mutationFn: friendsApi.inviteLink,
    onSuccess: async (data) => {
      await Share.share({
        message: `Join me on Gerege Guild — open this link to ride with me: ${data.url}`,
        url: data.url,
      });
    },
  });
  return (
    <Button
      label={m.isPending ? 'Forging…' : 'Invite a friend'}
      onPress={() => m.mutate()}
      disabled={m.isPending}
      variant="secondary"
    />
  );
}
