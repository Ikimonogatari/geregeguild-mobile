import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { FlashList } from '@shopify/flash-list';
import { Text, View, Pressable, TextInput, ScrollView } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { Swords, Users, Plus, ChevronRight } from 'lucide-react-native';
import { Button } from '../../components/Button';
import { ErrorBanner } from '../../components/ErrorBanner';
import { guildsApi } from '../../api/guilds';
import { t } from '../../i18n';

export function GuildBrowse() {
  const insets = useSafeAreaInsets();
  const qc = useQueryClient();
  const { data: guilds = [], isError, refetch, isLoading } = useQuery({
    queryKey: ['guilds'],
    queryFn: guildsApi.list,
  });
  const [name, setName] = useState('');
  const [tag, setTag] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const create = useMutation({
    mutationFn: () => guildsApi.create({ name: name.trim(), tag: tag.trim() }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['profile'] });
      qc.invalidateQueries({ queryKey: ['guilds'] });
      setName(''); setTag(''); setShowCreate(false);
    },
    onError: (e: any) => setErr(e?.response?.data?.message ?? e?.message ?? t('guild.browse.error')),
  });

  const join = useMutation({
    mutationFn: (id: string) => guildsApi.join(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['profile'] });
      qc.invalidateQueries({ queryKey: ['guilds'] });
    },
    onError: (e: any) => setErr(e?.response?.data?.message ?? e?.message ?? t('guild.browse.error')),
  });

  return (
    <ScrollView
      className="flex-1 bg-ink"
      contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: 32, paddingHorizontal: 16, gap: 16 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View className="items-center gap-2 pt-2">
        <View className="w-14 h-14 rounded-full bg-charcoal items-center justify-center border border-gold/30">
          <Swords color="#C5A059" size={26} strokeWidth={2} />
        </View>
        <Text className="text-cream font-heading text-2xl mt-1">Join a guild</Text>
        <Text className="text-muted font-sans text-center text-sm" style={{ maxWidth: 280 }}>
          Ride together. Karma you earn while in a guild adds to its total.
        </Text>
      </View>

      {/* Create card (collapsed by default) */}
      <View className="bg-charcoal rounded-3xl border border-gold/15 overflow-hidden">
        <Pressable
          onPress={() => { Haptics.selectionAsync().catch(() => {}); setShowCreate((s) => !s); setErr(null); }}
          accessibilityRole="button"
          accessibilityLabel="Create a guild"
          className="flex-row items-center justify-between p-4"
        >
          <View className="flex-row items-center gap-3">
            <View className="w-9 h-9 rounded-full bg-gold/15 items-center justify-center border border-gold/40">
              <Plus color="#C5A059" size={18} strokeWidth={2.4} />
            </View>
            <View>
              <Text className="text-cream font-heading text-base">Create new guild</Text>
              <Text className="text-muted font-sans text-xs mt-0.5">You become the owner</Text>
            </View>
          </View>
          <ChevronRight
            color="#8B8B8B"
            size={18}
            strokeWidth={2}
            style={{ transform: [{ rotate: showCreate ? '90deg' : '0deg' }] }}
          />
        </Pressable>

        {showCreate && (
          <MotiView
            from={{ opacity: 0, translateY: -6 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 250 }}
            className="px-4 pb-4 gap-3"
          >
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder={t('guild.browse.name')}
              placeholderTextColor="#5C5C5C"
              className="bg-ink text-cream rounded-2xl px-4 h-12 font-sans border border-gold/15"
            />
            <TextInput
              value={tag}
              onChangeText={(v) => setTag(v.toUpperCase())}
              placeholder={t('guild.browse.tag')}
              placeholderTextColor="#5C5C5C"
              autoCapitalize="characters"
              maxLength={5}
              className="bg-ink text-cream rounded-2xl px-4 h-12 font-sans border border-gold/15"
            />
            <Button
              label={create.isPending ? t('guild.browse.founding') : t('guild.browse.create')}
              onPress={() => create.mutate()}
              disabled={create.isPending}
            />
            {err && <Text className="text-danger font-sans text-sm">{err}</Text>}
          </MotiView>
        )}
      </View>

      {/* List of guilds */}
      <View className="gap-2">
        <View className="flex-row items-center justify-between mt-2 mb-1">
          <Text className="text-muted font-sans text-xs tracking-widest uppercase">
            {t('guild.browse.orJoin')}
          </Text>
          <Text className="text-muted font-sans text-xs">{guilds.length}</Text>
        </View>

        {isError && <ErrorBanner message={t('common.errorGeneric')} onRetry={() => refetch()} />}

        {isLoading ? (
          <View className="h-24" />
        ) : guilds.length === 0 ? (
          <View className="bg-charcoal rounded-2xl p-6 items-center gap-2 border border-gold/10">
            <Users color="#8B8B8B" size={22} strokeWidth={2} />
            <Text className="text-muted font-sans text-sm text-center">
              No open guilds yet. Be the first to start one.
            </Text>
          </View>
        ) : (
          <View style={{ minHeight: Math.min(420, guilds.length * 80 + 8) }}>
            <FlashList
              data={guilds}
              renderItem={({ item, index }) => (
                <MotiView
                  from={{ opacity: 0, translateY: 6 }}
                  animate={{ opacity: 1, translateY: 0 }}
                  transition={{ type: 'timing', duration: 250, delay: Math.min(index * 40, 300) }}
                >
                  <Pressable
                    onPress={() => { Haptics.selectionAsync().catch(() => {}); join.mutate(item.id); }}
                    accessibilityLabel={`Join ${item.name}`}
                    className="bg-charcoal rounded-2xl p-4 my-1 flex-row justify-between items-center border border-gold/10"
                  >
                    <View className="flex-row items-center gap-3 flex-1">
                      <View className="w-10 h-10 rounded-xl bg-ink items-center justify-center border border-gold/30">
                        <Text className="text-gold font-heading text-xs">{item.tag}</Text>
                      </View>
                      <View className="flex-1">
                        <Text className="text-cream font-heading text-base" numberOfLines={1}>{item.name}</Text>
                        <Text className="text-muted font-sans text-xs mt-0.5">{item.totalKarma} karma</Text>
                      </View>
                    </View>
                    <View className="bg-gold/15 border border-gold/40 rounded-full px-3 py-1">
                      <Text className="text-gold font-heading text-xs">{t('guild.browse.join')}</Text>
                    </View>
                  </Pressable>
                </MotiView>
              )}
            />
          </View>
        )}
      </View>
    </ScrollView>
  );
}
