import { useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Modal, Pressable, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { MotiView } from 'moti';
import { seasonApi } from '../../api/season';
import { Button } from '../../components/Button';
import { storage } from '../../lib/storage';
import { t } from '../../i18n';

export function SeasonCloseCard() {
  const qc = useQueryClient();

  // gate the query: only run when a JWT exists, otherwise it spams /api with 401s
  const tokenQ = useQuery({
    queryKey: ['auth', 'token'],
    queryFn: () => storage.getToken(),
    staleTime: 60_000,
  });

  const { data: r } = useQuery({
    queryKey: ['season', 'last-result-for-me'],
    queryFn: seasonApi.lastResult,
    enabled: !!tokenQ.data,
    staleTime: 60_000,
  });

  const ack = useMutation({
    mutationFn: (id: number) => seasonApi.ack(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['season', 'last-result-for-me'] }),
  });

  useEffect(() => {
    if (r && !r.acked && r.position <= 3) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    }
  }, [r]);

  if (!r || r.acked || r.position > 3) return null;

  return (
    <Modal visible transparent animationType="fade">
      <View className="flex-1 bg-black/85 items-center justify-center p-6">
        <MotiView
          from={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 700 }}
          className="bg-charcoal border-2 border-gold rounded-3xl p-6 items-center gap-4 max-w-sm"
        >
          <Text className="text-gold font-heading text-3xl">{t('board.seasonCloseTitle', { n: r.seasonId })}</Text>
          <Text className="text-cream font-heading text-5xl">#{r.position}</Text>
          <Text className="text-muted font-sans text-center">{t('board.seasonCloseKarma', { xp: r.xp })}</Text>
          <Text className="text-gold font-sans text-sm">{t('board.seasonCloseBadge')}</Text>
          <Button label={t('board.seasonCloseContinue')} onPress={() => ack.mutate(r.seasonId)} />
        </MotiView>
      </View>
    </Modal>
  );
}
