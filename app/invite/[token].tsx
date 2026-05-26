import { useEffect, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { View, Text } from 'react-native';
import { friendsApi } from '../../src/api/friends';
import { Button } from '../../src/components/Button';
import { t } from '../../src/i18n';

export default function Invite() {
  const { token } = useLocalSearchParams<{ token: string }>();
  const router = useRouter();
  const [state, setState] = useState<'pending' | 'ok' | 'err'>('pending');
  const [msg, setMsg] = useState(t('friends.acceptingInvite'));

  useEffect(() => {
    if (!token) { setState('err'); setMsg(t('friends.inviteNoToken')); return; }
    friendsApi.acceptLink(token)
      .then(() => { setState('ok'); setMsg(t('friends.inviteAccepted')); })
      .catch((e: any) => { setState('err'); setMsg(e?.response?.data?.message ?? t('friends.inviteFailed')); });
  }, [token]);

  return (
    <View className="flex-1 bg-ink items-center justify-center p-6 gap-4">
      <Text className="text-cream font-heading text-2xl">{msg}</Text>
      <Button label={t('celebration.continue')} onPress={() => router.replace('/(tabs)/profile' as any)} />
    </View>
  );
}
