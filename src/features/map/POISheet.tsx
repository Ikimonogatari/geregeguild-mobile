import { useState } from 'react';
import { Modal, View, Text, Image, Pressable, ScrollView, KeyboardAvoidingView, Platform, Dimensions } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { MotiView } from 'moti';
import { X, MapPin, BookOpen, MessageSquare, BarChart3 } from 'lucide-react-native';
import { POI } from '../../api/types';
import { poiExperiencesApi } from '../../api/poiExperiences';
import { CheckInButton } from '../check-in/CheckInButton';
import { ExperienceCard } from '../poi/ExperienceCard';
import { ExperienceComposer } from '../poi/ExperienceComposer';
import { POIStats } from '../poi/POIStats';

type Tab = 'lore' | 'experiences' | 'stats';

const { height: SCREEN_H } = Dimensions.get('window');

export function POISheet({
  poi, onClose, unlocked,
}: { poi: POI | null; onClose: () => void; unlocked: boolean }) {
  const [tab, setTab] = useState<Tab>('lore');

  const { data: experiences = [], isLoading: expLoading } = useQuery({
    queryKey: ['poi', poi?.id, 'experiences'],
    queryFn: () => poiExperiencesApi.list(poi!.id),
    enabled: !!poi && tab === 'experiences',
  });

  if (!poi) return null;

  const sheetHeight = Math.min(SCREEN_H * 0.82, SCREEN_H - 80);

  const TabBtn = ({ id, label, icon }: { id: Tab; label: string; icon: React.ReactNode }) => {
    const active = tab === id;
    return (
      <Pressable
        onPress={() => { Haptics.selectionAsync().catch(() => {}); setTab(id); }}
        accessibilityRole="button"
        accessibilityLabel={label}
        className={`flex-1 h-10 flex-row items-center justify-center gap-1.5 rounded-xl ${active ? 'bg-gold' : ''}`}
      >
        {icon}
        <Text className={`font-heading text-xs ${active ? 'text-charcoal' : 'text-muted'}`}>
          {label}
        </Text>
      </Pressable>
    );
  };

  return (
    <Modal visible animationType="slide" transparent onRequestClose={onClose} statusBarTranslucent>
      <Pressable className="flex-1 bg-black/60" onPress={onClose} />
      <View
        style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: sheetHeight }}
        className="bg-ink rounded-t-3xl border-t border-gold/25 overflow-hidden"
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
        >
          {/* Grab handle */}
          <View className="items-center pt-2.5 pb-1">
            <View className="w-10 h-1 rounded-full bg-gold/40" />
          </View>

          {/* Close X */}
          <Pressable
            onPress={onClose}
            accessibilityLabel="Close"
            style={{ position: 'absolute', top: 10, right: 12, zIndex: 10 }}
            className="w-8 h-8 rounded-full bg-charcoal border border-gold/30 items-center justify-center"
          >
            <X color="#C5A059" size={14} strokeWidth={2.4} />
          </Pressable>

          {/* Header */}
          <View className="px-5 pb-3">
            {poi.imageUrl ? (
              <Image
                source={{ uri: poi.imageUrl }}
                style={{ width: '100%', height: 140, borderRadius: 18 }}
                accessibilityIgnoresInvertColors
              />
            ) : (
              <View
                style={{ width: '100%', height: 140, borderRadius: 18 }}
                className="bg-charcoal items-center justify-center border border-gold/15"
              >
                <MapPin color="#C5A059" size={28} strokeWidth={1.8} />
              </View>
            )}
            <View className="flex-row items-center justify-between mt-3">
              <View className="flex-1">
                <Text className="text-cream font-heading text-2xl" numberOfLines={1}>{poi.name}</Text>
                <Text className="text-muted font-sans text-xs mt-0.5">
                  {poi.type}{poi.region ? ` · ${poi.region}` : ''}
                </Text>
              </View>
              {unlocked && (
                <View className="px-2 py-1 rounded-full bg-gold/15 border border-gold/40 ml-2">
                  <Text className="text-gold font-heading text-[10px] tracking-widest uppercase">Unlocked</Text>
                </View>
              )}
            </View>
          </View>

          {/* Tab bar */}
          <View className="mx-5 flex-row bg-charcoal rounded-2xl p-1 border border-gold/15">
            <TabBtn id="lore" label="Lore" icon={<BookOpen color={tab === 'lore' ? '#1A1A1A' : '#8B8B8B'} size={13} strokeWidth={2.4} />} />
            <TabBtn id="experiences" label="Posts" icon={<MessageSquare color={tab === 'experiences' ? '#1A1A1A' : '#8B8B8B'} size={13} strokeWidth={2.4} />} />
            <TabBtn id="stats" label="Stats" icon={<BarChart3 color={tab === 'stats' ? '#1A1A1A' : '#8B8B8B'} size={13} strokeWidth={2.4} />} />
          </View>

          {/* Tab content */}
          <ScrollView
            contentContainerStyle={{ padding: 20, paddingBottom: 24, gap: 12 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            className="flex-1"
          >
            {tab === 'lore' && (
              <MotiView
                key="lore"
                from={{ opacity: 0, translateY: 4 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 250 }}
                className="bg-charcoal rounded-2xl p-4 border border-gold/15"
              >
                <Text className="text-gold font-sans text-[10px] tracking-widest uppercase mb-2">
                  {unlocked ? 'The lore' : 'About'}
                </Text>
                <Text className="text-cream font-sans text-base leading-6">
                  {unlocked
                    ? (poi.lore || poi.description || 'No lore yet.')
                    : (poi.description || 'Check in to unlock the full story.')}
                </Text>
              </MotiView>
            )}

            {tab === 'experiences' && (
              <MotiView
                key="experiences"
                from={{ opacity: 0, translateY: 4 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 250 }}
                className="gap-2"
              >
                {unlocked ? (
                  <ExperienceComposer poiId={poi.id} />
                ) : (
                  <View className="bg-charcoal rounded-2xl p-4 border border-gold/15">
                    <Text className="text-muted font-sans text-sm">
                      Check in here to share your own experience.
                    </Text>
                  </View>
                )}

                {expLoading ? (
                  <Text className="text-muted font-sans text-xs text-center mt-2">Loading…</Text>
                ) : experiences.length === 0 ? (
                  <View className="bg-charcoal rounded-2xl p-4 items-center border border-gold/10 mt-1">
                    <Text className="text-muted font-sans text-sm">No experiences yet.</Text>
                  </View>
                ) : (
                  experiences.map((e, i) => <ExperienceCard key={e.id} exp={e} index={i} />)
                )}
              </MotiView>
            )}

            {tab === 'stats' && (
              <MotiView
                key="stats"
                from={{ opacity: 0, translateY: 4 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 250 }}
              >
                <POIStats poiId={poi.id} />
              </MotiView>
            )}
          </ScrollView>

          {/* Pinned check-in button */}
          <View className="px-5 py-3 border-t border-gold/15 bg-ink">
            <CheckInButton poi={poi} unlocked={unlocked} />
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}
