import { Modal, View, Text, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useUIStore } from '../stores/uiStore';
import { KarmaCounter } from '../features/karma/KarmaCounter';
import { LevelUp } from '../features/karma/LevelUp';
import { RankUp } from '../features/karma/RankUp';
import { Button } from './Button';
import { badgesApi } from '../api/badges';
import { BadgeUnlockCard } from '../features/badges/BadgeUnlockCard';
import { useShare } from '../features/share/useShare';
import { ShareCard } from './ShareCard';
import { profileApi } from '../api/profile';
import { t } from '../i18n';

export function Celebration() {
  const c = useUIStore(s => s.celebration);
  const close = useUIStore(s => s.clearCelebration);

  useEffect(() => {
    if (c) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  }, [c]);

  const { data: allBadges = [] } = useQuery({
    queryKey: ['badges'],
    queryFn: badgesApi.list,
    enabled: !!c?.awardedBadgeCodes?.length,
  });
  const awardedBadges = (c?.awardedBadgeCodes ?? [])
    .map(code => allBadges.find(b => b.code === code))
    .filter((b): b is NonNullable<typeof b> => !!b);

  const { data: me } = useQuery({ queryKey: ['profile'], queryFn: profileApi.me, enabled: !!c });
  const share = useShare();
  const onShare = async () => {
    if (!c || !me) return;
    await share.trigger(
      `+${c.pointsEarned} karma at ${c.poi.name}`,
      `https://geregeguild.app/share/poi/${c.poi.id}`,
    );
  };

  if (!c) return null;

  return (
    <Modal visible transparent animationType="fade" onRequestClose={close}>
      <Pressable
        className="flex-1 bg-black/80 items-center justify-center p-6 gap-4"
        onPress={close}
      >
        <Text className="text-cream font-heading text-2xl">{c.poi.name}</Text>
        <KarmaCounter from={c.newTotalXp - c.pointsEarned} to={c.newTotalXp} />
        {c.levelChanged && <LevelUp level={c.level} />}
        {c.rankChanged && <RankUp rank={c.rank} />}
        {awardedBadges.map((b, i) => (
          <BadgeUnlockCard key={b.id} badge={b} delay={i * 200} />
        ))}
        <View className="bg-charcoal rounded-2xl p-4 max-w-sm">
          <Text className="text-cream font-sans text-base">{c.lore}</Text>
        </View>
        <Button label={t('celebration.share')} onPress={onShare} variant="secondary" />
        <Button label={t('celebration.continue')} onPress={close} />
        <View style={{ position: 'absolute', left: -10000, top: -10000 }} pointerEvents="none">
          {c && me && <ShareCard ref={share.ref} username={me.username} rank={me.rank} result={c} />}
        </View>
      </Pressable>
    </Modal>
  );
}
