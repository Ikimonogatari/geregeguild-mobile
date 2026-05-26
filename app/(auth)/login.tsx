import { useState } from 'react';
import { View, Text, TextInput, Image, ImageBackground, KeyboardAvoidingView, Platform, ScrollView, Pressable, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowRight, User, Lock } from 'lucide-react-native';
import { Button } from '../../src/components/Button';
import { useAuth } from '../../src/hooks/useAuth';
import { t } from '../../src/i18n';
import { API_BASE_URL } from '../../src/api/client';

const { height: SCREEN_H } = Dimensions.get('window');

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
      await login(u.trim(), p);
      router.replace('/(tabs)/map' as any);
    } catch (e: any) {
      setErr(e?.response?.data?.message ?? e?.message ?? t('auth.login.failed'));
    } finally {
      setLoading(false);
    }
  };

  // hero takes ~45% of the screen so the form has real breathing room
  const heroHeight = Math.max(320, Math.round(SCREEN_H * 0.45));

  return (
    <View className="flex-1 bg-ink">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Full-bleed hero */}
          <ImageBackground
            source={require('../../assets/images/1.jpg')}
            style={{ width: '100%', height: heroHeight }}
            accessibilityIgnoresInvertColors
          >
            <LinearGradient
              colors={['rgba(10,10,10,0.55)', 'rgba(10,10,10,0.85)', 'rgba(10,10,10,1)']}
              locations={[0, 0.65, 1]}
              style={{ flex: 1, paddingHorizontal: 24, paddingTop: 64, justifyContent: 'flex-end', paddingBottom: 56 }}
            >
              <MotiView
                from={{ opacity: 0, translateY: 12 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 600 }}
              >
                <Image
                  source={require('../../assets/images/logo.png')}
                  style={{ width: 200, height: 134 }}
                  resizeMode="contain"
                  accessibilityIgnoresInvertColors
                />
              </MotiView>
            </LinearGradient>
          </ImageBackground>

          {/* Floating glass card overlapping the hero */}
          <MotiView
            from={{ opacity: 0, translateY: 16 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 600, delay: 150 }}
            style={{ marginTop: -32, marginHorizontal: 20, padding: 24, gap: 16 }}
            className="bg-charcoal rounded-3xl border border-gold/20"
          >
            <View className="gap-1">
              <Text className="text-cream font-heading text-3xl">{t('auth.login.title')}</Text>
              <View className="h-0.5 w-10 bg-gold rounded-full mt-2" />
            </View>

            <View className="gap-3 mt-3">
              {/* username */}
              <View className="flex-row items-center bg-ink rounded-2xl border border-gold/15 px-4 h-14">
                <User color="#8B8B8B" size={18} strokeWidth={2} />
                <TextInput
                  value={u}
                  onChangeText={setU}
                  placeholder="Username"
                  placeholderTextColor="#5C5C5C"
                  autoCapitalize="none"
                  autoCorrect={false}
                  className="flex-1 ml-3 text-cream font-sans"
                  style={{ height: '100%' }}
                />
              </View>

              {/* password */}
              <View className="flex-row items-center bg-ink rounded-2xl border border-gold/15 px-4 h-14">
                <Lock color="#8B8B8B" size={18} strokeWidth={2} />
                <TextInput
                  value={p}
                  onChangeText={setP}
                  placeholder="Password"
                  placeholderTextColor="#5C5C5C"
                  secureTextEntry
                  className="flex-1 ml-3 text-cream font-sans"
                  style={{ height: '100%' }}
                />
              </View>
            </View>

            {err && (
              <MotiView
                from={{ opacity: 0, translateY: -4 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 200 }}
                className="bg-danger/10 border border-danger/40 rounded-xl px-3 py-2"
              >
                <Text className="text-danger font-sans text-sm">{err}</Text>
              </MotiView>
            )}

            <Button
              label={loading ? t('auth.login.submitting') : t('auth.login.submit')}
              onPress={submit}
              disabled={loading}
            />

            {/* secondary CTA — sign-up */}
            <View className="flex-row items-center gap-3 mt-2">
              <View className="flex-1 h-px bg-gold/15" />
              <Text className="text-muted font-sans text-xs">{t('auth.login.dividerNew')}</Text>
              <View className="flex-1 h-px bg-gold/15" />
            </View>

            <Pressable
              onPress={() => {
                Haptics.selectionAsync().catch(() => {});
                router.push('/(auth)/register' as any);
              }}
              accessibilityRole="button"
              accessibilityLabel={t('auth.login.toRegister')}
              className="flex-row items-center justify-center gap-2 h-14 rounded-2xl border border-gold/40 active:opacity-80"
            >
              <Text className="text-gold font-heading text-base">
                {t('auth.login.toRegister')}
              </Text>
              <ArrowRight color="#C5A059" size={16} strokeWidth={2.5} />
            </Pressable>
          </MotiView>

          {__DEV__ && (
            <View className="items-center mt-4 mb-2">
              <Text className="text-muted font-sans text-[10px]">
                API · {API_BASE_URL}
              </Text>
            </View>
          )}
          <View style={{ height: 32 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
