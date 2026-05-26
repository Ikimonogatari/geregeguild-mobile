import { Modal, View, Text, Pressable, ScrollView, Image } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { MotiView } from 'moti';
import { Sparkles } from 'lucide-react-native';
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
    <Modal visible transparent animationType="fade" onRequestClose={close} statusBarTranslucent>
      <View className="flex-1 bg-ink/95">
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 16 }}
        >
          {/* radial gold glow background */}
          <MotiView
            from={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 0.18, scale: 1.6 }}
            transition={{ type: 'timing', duration: 1200 }}
            style={{ position: 'absolute', width: 320, height: 320, borderRadius: 160, backgroundColor: '#C5A059' }}
          />

          {/* POI image with gold ring */}
          {!!c.poi.imageUrl && (
            <MotiView
              from={{ opacity: 0, scale: 0.85, translateY: 8 }}
              animate={{ opacity: 1, scale: 1, translateY: 0 }}
              transition={{ type: 'timing', duration: 500 }}
              className="rounded-full border-2 border-gold p-1 bg-ink"
            >
              <Image
                source={{ uri: c.poi.imageUrl }}
                style={{ width: 96, height: 96, borderRadius: 48 }}
                accessibilityIgnoresInvertColors
              />
            </MotiView>
          )}

          {/* "gerege claimed" tag */}
          <MotiView
            from={{ opacity: 0, translateY: -4 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 600, delay: 100 }}
            className="flex-row items-center gap-2 px-3 py-1 rounded-full border border-gold/50 bg-gold/10"
          >
            <Sparkles color="#C5A059" size={14} strokeWidth={2.4} />
            <Text className="text-gold font-sans text-xs tracking-widest uppercase">
              {c.isFirstVisit ? t('celebration.firstVisit') : t('celebration.revisit')}
            </Text>
          </MotiView>

          {/* POI name */}
          <MotiView
            from={{ opacity: 0, translateY: 6 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 500, delay: 200 }}
          >
            <Text className="text-cream font-heading text-3xl text-center">{c.poi.name}</Text>
          </MotiView>

          {/* karma counter */}
          <MotiView
            from={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'timing', duration: 500, delay: 300 }}
          >
            <KarmaCounter from={c.newTotalXp - c.pointsEarned} to={c.newTotalXp} />
          </MotiView>

          {c.levelChanged && <LevelUp level={c.level} />}
          {c.rankChanged && <RankUp rank={c.rank} />}
          {awardedBadges.map((b, i) => (
            <BadgeUnlockCard key={b.id} badge={b} delay={400 + i * 200} />
          ))}

          {/* lore card */}
          {!!c.lore && (
            <MotiView
              from={{ opacity: 0, translateY: 6 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ type: 'timing', duration: 600, delay: 500 }}
              className="bg-charcoal rounded-2xl p-4 border border-gold/15 max-w-sm"
            >
              <Text className="text-gold font-sans text-xs tracking-widest uppercase mb-2">
                The lore
              </Text>
              <Text className="text-cream font-sans text-base leading-6">{c.lore}</Text>
            </MotiView>
          )}

          <View className="flex-row gap-3 mt-2 w-full max-w-sm">
            <View className="flex-1">
              <Button label={t('celebration.share')} onPress={onShare} variant="secondary" />
            </View>
            <View className="flex-1">
              <Button label={t('celebration.continue')} onPress={close} />
            </View>
          </View>

          {/* hidden share card for capture */}
          <View style={{ position: 'absolute', left: -10000, top: -10000 }} pointerEvents="none">
            {c && me && <ShareCard ref={share.ref} username={me.username} rank={me.rank} result={c} />}
          </View>
        </ScrollView>

        {/* tappable dismiss layer at the very back */}
        <Pressable
          onPress={close}
          accessibilityLabel="Close"
          style={{ position: 'absolute', top: 12, right: 12, zIndex: 5 }}
          className="w-9 h-9 rounded-full bg-charcoal border border-gold/30 items-center justify-center"
        >
          <Text className="text-cream font-heading">×</Text>
        </Pressable>
      </View>
    </Modal>
  );
}
