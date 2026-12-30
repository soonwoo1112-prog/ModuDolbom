import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { TextField } from '@/components/TextField';
import { authRedirectUrl, useAuth } from '@/lib/auth';
import { supabase } from '@/lib/supabase';
import { radius, size, spacing, useColors } from '@/theme';

/** 같은 주소로 다시 보내려면 기다려야 하는 시간(Supabase 기본 60초) */
const RESEND_SECONDS = 60;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Supabase 오류를 사용자에게 보여 줄 말로 */
function friendlyError(code: string | undefined, message: string): string {
  if (code === 'over_email_send_rate_limit' || code === 'over_request_rate_limit') {
    return '메일을 너무 자주 요청했어요. 잠시 뒤에 다시 시도해 주세요.';
  }
  if (code === 'email_address_not_authorized') {
    return '지금은 테스트 기간이라 등록된 이메일로만 받을 수 있어요.';
  }
  if (code === 'email_address_invalid' || code === 'validation_failed') {
    return '이메일 주소를 다시 확인해 주세요.';
  }
  return message || '메일을 보내지 못했어요. 다시 시도해 주세요.';
}

function comingSoon(name: string) {
  Alert.alert(`${name} 로그인은 곧 열려요`, '준비되는 동안 이메일로 시작해 주세요.');
}

/** 캔버스 20. 시작하기 */
export default function Login() {
  const c = useColors();
  const { linkError } = useAuth();
  const [email, setEmail] = useState('');
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [wait, setWait] = useState(0);

  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  async function send(address: string) {
    if (!supabase) return;
    const value = address.trim().toLowerCase();
    if (!EMAIL.test(value)) {
      setError('이메일 주소를 다시 확인해 주세요.');
      return;
    }
    setError(null);
    setSending(true);
    const { error: err } = await supabase.auth.signInWithOtp({
      email: value,
      options: { emailRedirectTo: authRedirectUrl },
    });
    setSending(false);
    if (err) {
      setError(friendlyError(err.code, err.message));
      return;
    }
    setSentTo(value);
    setWait(RESEND_SECONDS);
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.bgLayerDefault }]}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.hero}>
            <Image source={require('@/assets/images/splash-icon.png')} style={styles.mark} contentFit="contain" accessible={false} />
            <AppText variant="screenTitle" accessibilityRole="header">
              모두돌봄
            </AppText>
            <AppText variant="body" color="fgNeutralSubtle">
              이웃과 나란히 걷는 산책
            </AppText>
          </View>

          {sentTo ? (
            <View style={styles.block}>
              <View style={[styles.notice, { backgroundColor: c.bgBrandWeak }]}>
                <AppText variant="cardTitle">메일을 보냈어요</AppText>
                <AppText variant="body">
                  {sentTo}로 로그인 링크를 보냈어요. <AppText variant="bodyStrong">이 휴대폰에서</AppText> 메일을 열고 Sign
                  in을 눌러 주세요.
                </AppText>
                <AppText variant="detail" color="fgNeutralSubtle">
                  메일이 안 보이면 스팸함도 확인해 주세요.
                </AppText>
              </View>
              {error ? (
                <AppText variant="detail" color="fgCritical">
                  {error}
                </AppText>
              ) : null}
              <Button
                variant="neutral"
                label={wait > 0 ? `${wait}초 뒤에 다시 보낼 수 있어요` : '메일 다시 보내기'}
                disabled={wait > 0}
                loading={sending}
                onPress={() => send(sentTo)}
              />
              <Button
                variant="ghost"
                label="다른 이메일로 받기"
                onPress={() => {
                  setSentTo(null);
                  setError(null);
                }}
              />
            </View>
          ) : (
            <View style={styles.block}>
              <SsoButton label="카카오로 시작하기" mark="K" bg="#FEE500" fg="#191919" onPress={() => comingSoon('카카오')} />
              <SsoButton label="네이버로 시작하기" mark="N" bg="#03C75A" fg="#FFFFFF" onPress={() => comingSoon('네이버')} />
              <SsoButton label="Apple로 계속하기" mark="" bg={c.bgNeutralSolid} fg={c.fgOnNeutralSolid} onPress={() => comingSoon('Apple')} />

              <View style={styles.divider}>
                <View style={[styles.line, { backgroundColor: c.strokeNeutralSubtle }]} />
                <AppText variant="detail" color="fgNeutralSubtle">
                  또는 이메일로
                </AppText>
                <View style={[styles.line, { backgroundColor: c.strokeNeutralSubtle }]} />
              </View>

              <TextField
                label="이메일"
                value={email}
                onChangeText={(v) => {
                  setEmail(v);
                  if (error) setError(null);
                }}
                placeholder="name@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                textContentType="emailAddress"
                returnKeyType="send"
                onSubmitEditing={() => send(email)}
                error={error ?? linkError}
              />
              <Button label="로그인 링크 받기" loading={sending} disabled={!email.trim()} onPress={() => send(email)} />
            </View>
          )}

          <AppText variant="tag" color="fgNeutralSubtle" style={styles.terms}>
            시작하면 서비스 이용약관과 개인정보 처리방침에 동의하게 돼요
          </AppText>
          {__DEV__ ? (
            // 개발 중에만 보여요: Supabase Redirect URLs 목록과 비교하는 용도
            <AppText variant="tag" color="fgNeutralSubtle" style={styles.terms} selectable>
              개발용 · 로그인 후 돌아올 주소: {authRedirectUrl}
            </AppText>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

type SsoProps = { label: string; mark: string; bg: string; fg: string; onPress: () => void };

/** 카카오·네이버·Apple 버튼. 로고는 각 회사 가이드의 이미지로 바꿀 자리예요. */
function SsoButton({ label, mark, bg, fg, onPress }: SsoProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityHint="준비 중이에요"
      onPress={onPress}
      style={({ pressed }) => [styles.sso, { backgroundColor: bg, opacity: pressed ? 0.85 : 1 }]}>
      {mark ? (
        <AppText variant="bodyStrong" style={[styles.ssoMark, { color: fg }]}>
          {mark}
        </AppText>
      ) : null}
      <AppText variant="bodyStrong" style={{ color: fg }}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  scroll: { flexGrow: 1, paddingHorizontal: spacing.x4, paddingBottom: spacing.x6 },
  hero: { flex: 1, minHeight: 260, alignItems: 'center', justifyContent: 'center', gap: spacing.x2 },
  mark: { width: 96, height: 96 },
  block: { gap: spacing.x2 },
  notice: { borderRadius: radius.r4, padding: spacing.x4, gap: spacing.x2 },
  divider: { flexDirection: 'row', alignItems: 'center', gap: spacing.x3, marginVertical: spacing.x3 },
  line: { flex: 1, height: StyleSheet.hairlineWidth },
  sso: {
    height: size.buttonLarge,
    borderRadius: radius.r3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.x2,
  },
  ssoMark: { position: 'absolute', left: spacing.x5 },
  terms: { textAlign: 'center', marginTop: spacing.x5 },
});
