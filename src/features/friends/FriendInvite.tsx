import { Share } from 'react-native';
import { useMutation } from '@tanstack/react-query';
import { Button } from '../../components/Button';
import { friendsApi } from '../../api/friends';
import { t } from '../../i18n';

export function FriendInvite() {
  const m = useMutation({
    mutationFn: friendsApi.inviteLink,
    onSuccess: async (data) => {
      await Share.share({
        message: t('friends.inviteShareMessage', { url: data.url }),
        url: data.url,
      });
    },
  });
  return (
    <Button
      label={m.isPending ? t('friends.inviteForging') : t('friends.invite')}
      onPress={() => m.mutate()}
      disabled={m.isPending}
      variant="secondary"
    />
  );
}
