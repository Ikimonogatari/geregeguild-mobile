import { Modal, View, Text, Image, Pressable } from 'react-native';
import { POI } from '../../api/types';
import { CheckInButton } from '../check-in/CheckInButton';
import { t } from '../../i18n';

export function POISheet({
  poi, onClose, unlocked,
}: { poi: POI | null; onClose: () => void; unlocked: boolean }) {
  if (!poi) return null;
  return (
    <Modal visible animationType="slide" transparent onRequestClose={onClose}>
      <Pressable className="flex-1 bg-black/60" onPress={onClose} />
      <View className="absolute bottom-0 left-0 right-0 bg-charcoal rounded-t-3xl p-6 gap-4">
        {!!poi.imageUrl && <Image source={{ uri: poi.imageUrl }} className="w-full h-44 rounded-2xl" />}
        <Text className="text-cream font-heading text-2xl">{poi.name}</Text>
        <Text className="text-muted font-sans text-sm">
          {poi.type}{poi.region ? ` · ${poi.region}` : ''}
        </Text>
        <Text className="text-cream font-sans text-base">
          {unlocked ? poi.lore : (poi.description || t('poi.unlockHint'))}
        </Text>
        <CheckInButton poi={poi} unlocked={unlocked} />
      </View>
    </Modal>
  );
}
