import { MotiView } from 'moti';
import { Text, View } from 'react-native';
import { BadgeMedal } from '../../components/BadgeMedal';
import { BadgeDto } from '../../api/badges';
import { t } from '../../i18n';

export function BadgeUnlockCard({ badge, delay = 0 }: { badge: BadgeDto; delay?: number }) {
  return (
    <MotiView
      from={{ opacity: 0, translateX: 60 }}
      animate={{ opacity: 1, translateX: 0 }}
      transition={{ duration: 500, delay }}
      className="bg-charcoal border border-gold rounded-2xl p-4 flex-row items-center gap-3 max-w-sm"
    >
      <BadgeMedal tier={badge.tier} label="" />
      <View className="flex-1">
        <Text className="text-gold font-heading text-lg">{t('celebration.badgeUnlocked')}</Text>
        <Text className="text-cream font-heading">{badge.name}</Text>
        {!!badge.description && (
          <Text className="text-muted font-sans text-xs">{badge.description}</Text>
        )}
      </View>
    </MotiView>
  );
}
