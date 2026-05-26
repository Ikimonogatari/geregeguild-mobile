import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { FlashList } from '@shopify/flash-list';
import { Text, View, Pressable, TextInput } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Button } from '../../components/Button';
import { ErrorBanner } from '../../components/ErrorBanner';
import { guildsApi } from '../../api/guilds';

export function GuildBrowse() {
  const qc = useQueryClient();
  const { data: guilds = [], isError, refetch } = useQuery({ queryKey: ['guilds'], queryFn: guildsApi.list });
  const [name, setName] = useState('');
  const [tag, setTag] = useState('');
  const [err, setErr] = useState<string | null>(null);

  const create = useMutation({
    mutationFn: () => guildsApi.create({ name, tag }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['profile'] });
      qc.invalidateQueries({ queryKey: ['guilds'] });
      setName(''); setTag('');
    },
    onError: (e: any) => setErr(e?.response?.data?.message ?? 'Could not create caravan'),
  });

  const join = useMutation({
    mutationFn: (id: string) => guildsApi.join(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['profile'] });
      qc.invalidateQueries({ queryKey: ['guilds'] });
    },
    onError: (e: any) => setErr(e?.response?.data?.message ?? 'Could not join'),
  });

  return (
    <View className="flex-1 bg-ink p-4 gap-4">
      <Text className="text-cream font-heading text-xl">Found a caravan</Text>
      <TextInput
        value={name} onChangeText={setName} placeholder="Name (3-40 chars)"
        placeholderTextColor="#8B8B8B"
        className="bg-charcoal text-cream rounded-2xl px-4 h-12 font-sans"
      />
      <TextInput
        value={tag} onChangeText={(t) => setTag(t.toUpperCase())} placeholder="Tag (3-5 A-Z 0-9)"
        placeholderTextColor="#8B8B8B" autoCapitalize="characters" maxLength={5}
        className="bg-charcoal text-cream rounded-2xl px-4 h-12 font-sans"
      />
      <Button label={create.isPending ? 'Founding…' : 'Create'} onPress={() => create.mutate()} disabled={create.isPending} />
      {err && <Text className="text-danger font-sans text-sm">{err}</Text>}

      <Text className="text-cream font-heading text-xl mt-2">Or join one</Text>
      {isError && <ErrorBanner message="Could not load caravans." onRetry={() => refetch()} />}
      <View style={{ flex: 1, minHeight: 200 }}>
        <FlashList
          data={guilds}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => { Haptics.selectionAsync()?.catch(() => {}); join.mutate(item.id); }}
              accessibilityLabel={`Join ${item.name}`}
              className="bg-charcoal rounded-2xl p-4 my-2 flex-row justify-between items-center"
            >
              <View>
                <Text className="text-cream font-heading">[{item.tag}] {item.name}</Text>
                <Text className="text-muted font-sans text-xs">{item.totalKarma} karma</Text>
              </View>
              <Text className="text-gold font-sans">Join</Text>
            </Pressable>
          )}
        />
      </View>
    </View>
  );
}
