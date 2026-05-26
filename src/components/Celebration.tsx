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
        <Button label="Continue" onPress={close} />
      </Pressable>
    </Modal>
  );
}
