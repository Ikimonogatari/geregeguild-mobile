import { useState } from 'react';
import { Text, TextInput, View, Pressable } from 'react-native';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { Send } from 'lucide-react-native';
import { MotiView } from 'moti';
import { poiExperiencesApi } from '../../api/poiExperiences';

const MAX = 500;

export function ExperienceComposer({ poiId }: { poiId: string }) {
  const qc = useQueryClient();
  const [text, setText] = useState('');
  const [err, setErr] = useState<string | null>(null);

  const create = useMutation({
    mutationFn: () => poiExperiencesApi.create(poiId, text.trim()),
    onSuccess: () => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      setText('');
      setErr(null);
      qc.invalidateQueries({ queryKey: ['poi', poiId, 'experiences'] });
      qc.invalidateQueries({ queryKey: ['poi', poiId, 'stats'] });
      qc.invalidateQueries({ queryKey: ['profile'] });
    },
    onError: (e: any) => setErr(e?.response?.data?.message ?? e?.message ?? 'Could not post'),
  });

  const trimmed = text.trim();
  const length = text.length;
  const canSubmit = trimmed.length > 0 && length <= MAX && !create.isPending;

  return (
    <View className="bg-charcoal rounded-2xl p-3 gap-2 border border-gold/15">
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Share your experience…"
        placeholderTextColor="#5C5C5C"
        multiline
        maxLength={MAX + 50}
        className="text-cream font-sans text-sm"
        style={{ minHeight: 64, textAlignVertical: 'top' }}
      />
      <View className="flex-row items-center justify-between">
        <Text
          className={`font-sans text-[10px] ${length > MAX ? 'text-danger' : 'text-muted'}`}
        >
          {length}/{MAX}
        </Text>
        <Pressable
          onPress={() => {
            if (!canSubmit) return;
            Haptics.selectionAsync().catch(() => {});
            create.mutate();
          }}
          disabled={!canSubmit}
          accessibilityRole="button"
          accessibilityLabel="Post experience"
          className={`flex-row items-center gap-1.5 px-3 py-1.5 rounded-full ${
            canSubmit ? 'bg-gold' : 'bg-charcoal border border-gold/20'
          }`}
        >
          <Send color={canSubmit ? '#1A1A1A' : '#8B8B8B'} size={12} strokeWidth={2.4} />
          <Text className={`font-heading text-xs ${canSubmit ? 'text-charcoal' : 'text-muted'}`}>
            {create.isPending ? 'Posting…' : 'Post'}
          </Text>
        </Pressable>
      </View>
      {err && (
        <MotiView
          from={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ type: 'timing', duration: 200 }}
        >
          <Text className="text-danger font-sans text-xs">{err}</Text>
        </MotiView>
      )}
      <Text className="text-muted font-sans text-[10px]">
        First post here: +25 karma. Next two: +5 each. Max 3 per place.
      </Text>
    </View>
  );
}
