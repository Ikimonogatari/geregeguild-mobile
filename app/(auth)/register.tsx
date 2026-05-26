import { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import { useRouter, Link } from 'expo-router';
import { Button } from '../../src/components/Button';
import { useAuth } from '../../src/hooks/useAuth';
import { t } from '../../src/i18n';

export default function Register() {
  const router = useRouter();
  const { register } = useAuth();
  const [u, setU] = useState(''); const [p, setP] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const submit = async () => {
    setErr(null); setLoading(true);
    try { await register(u, p); router.replace('/(tabs)/map' as any); }
    catch (e: any) { setErr(e?.response?.data?.message ?? t('auth.register.failed')); }
    finally { setLoading(false); }
  };
  return (
    <View className="flex-1 bg-ink px-6 justify-center gap-4">
      <Text className="text-cream font-heading text-3xl mb-4">{t('auth.register.title')}</Text>
      <TextInput value={u} onChangeText={setU} placeholder={t('auth.login.username')} placeholderTextColor="#8B8B8B"
        autoCapitalize="none" className="bg-charcoal text-cream rounded-2xl px-4 h-12 font-sans" />
      <TextInput value={p} onChangeText={setP} placeholder={t('auth.login.password')} placeholderTextColor="#8B8B8B"
        secureTextEntry className="bg-charcoal text-cream rounded-2xl px-4 h-12 font-sans" />
      {err && <Text className="text-danger font-sans text-sm">{err}</Text>}
      <Button label={loading ? t('auth.register.submitting') : t('auth.register.submit')} onPress={submit} disabled={loading} />
      <Link href="/(auth)/login" className="text-gold font-sans text-center mt-2">{t('auth.register.toLogin')}</Link>
    </View>
  );
}
