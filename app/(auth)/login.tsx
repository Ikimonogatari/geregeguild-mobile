import { useState } from 'react';
import { View, Text, TextInput, Image, ImageBackground, KeyboardAvoidingView, Platform, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Button } from '../../src/components/Button';
import { useAuth } from '../../src/hooks/useAuth';
import { t } from '../../src/i18n';

export default function Login() {
  const router = useRouter();
  const { login } = useAuth();
  const [u, setU] = useState('');
  const [p, setP] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!u || !p) { setErr('Enter a username and password'); return; }
    setErr(null);
    setLoading(true);
    try {
      await login(u, p);
      router.replace('/(tabs)/map' as any);
    } catch (e: any) {
      setErr(e?.response?.data?.message ?? t('auth.login.failed'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-ink">
      {/* Hero image with dark overlay */}
      <ImageBackground
        source={require('../../assets/images/1.jpg')}
        style={{ width: '100%', height: 320 }}
        accessibilityIgnoresInvertColors
      >
        <View className="flex-1 bg-ink/70 items-center justify-end pb-6">
          <Image
            source={require('../../assets/images/logo.png')}
            style={{ width: 220, height: 147 }}
            resizeMode="contain"
            accessibilityIgnoresInvertColors
          />
        </View>
        {/* gold seam at bottom of hero */}
        <View className="h-px bg-gold/40" />
      </ImageBackground>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ flexGrow: 1, padding: 24, gap: 16 }}
        >
          <View className="gap-1 items-center">
            <Text className="text-cream font-heading text-2xl">Welcome back, rider</Text>
            <Text className="text-muted font-sans text-xs tracking-widest uppercase">
              The steppe remembers you
            </Text>
          </View>

          <View className="gap-3 mt-4">
            <TextInput
              value={u}
              onChangeText={setU}
              placeholder={t('auth.login.username')}
              placeholderTextColor="#5C5C5C"
              autoCapitalize="none"
              autoCorrect={false}
              className="bg-charcoal text-cream rounded-2xl px-4 h-14 font-sans border border-gold/15"
            />
            <TextInput
              value={p}
              onChangeText={setP}
              placeholder={t('auth.login.password')}
              placeholderTextColor="#5C5C5C"
              secureTextEntry
              className="bg-charcoal text-cream rounded-2xl px-4 h-14 font-sans border border-gold/15"
            />
          </View>

          {err && (
            <View className="bg-danger/10 border border-danger/40 rounded-xl px-3 py-2">
              <Text className="text-danger font-sans text-sm">{err}</Text>
            </View>
          )}

          <View className="mt-2">
            <Button
              label={loading ? t('auth.login.submitting') : t('auth.login.submit')}
              onPress={submit}
              disabled={loading}
            />
          </View>

          <View className="flex-row items-center gap-3 mt-6">
            <View className="flex-1 h-px bg-gold/20" />
            <Text className="text-muted font-sans text-xs tracking-widest uppercase">new rider?</Text>
            <View className="flex-1 h-px bg-gold/20" />
          </View>

          <Pressable
            onPress={() => {
              Haptics.selectionAsync().catch(() => {});
              router.push('/(auth)/register' as any);
            }}
            accessibilityRole="button"
            accessibilityLabel={t('auth.login.toRegister')}
            className="bg-charcoal border-2 border-gold rounded-2xl px-5 h-14 items-center justify-center active:opacity-80"
          >
            <Text className="text-gold font-heading text-base">
              {t('auth.login.toRegister')}
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
