import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'expo-image';
import { useEffect, useState, type ReactNode } from 'react';
import { Alert, KeyboardAvoidingView, Linking, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { AppText } from '@/components/AppText';
import { BottomCTA } from '@/components/BottomCTA';
import { Button, GuideButton } from '@/components/Button';
import { DevEmailLink } from '@/components/DevEmailLink';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/PressableScale';
import { TextField } from '@/components/TextField';
import { TopNav } from '@/components/TopNav';
import { authRedirectUrl, useAuth } from '@/lib/auth';
import { hapticSuccess } from '@/lib/haptics';
import { useMyDong } from '@/lib/my-dong';
import { supabase } from '@/lib/supabase';
import { radius, size, spacing, useColors } from '@/theme';

/** 같은 주소로 다시 보내려면 기다려야 하는 시간(Supabase 기본 60초) */
const RESEND_SECONDS = 60;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** 지난번에 쓴 로그인 방법(다시 온 사람에게 "최근에 …로 로그인했어요") */
const LAST_KEY = 'md-last-login';

type Method = 'kakao' | 'apple' | 'naver' | 'email';
const METHODS: Method[] = ['kakao', 'apple', 'naver', 'email'];

/** Supabase 오류를 사용자에게 보여 줄 말로 */
function friendlyError(code: string | undefined, message: string): string {
  if (code === 'over_email_send_rate_limit' || code === 'over_request_rate_limit') {
    return '메일을 너무 자주 요청했어요. 잠시 뒤에 다시 시도해 주세요';
  }
  if (code === 'email_address_not_authorized') {
    return '지금은 테스트 기간이라 등록된 이메일로만 받을 수 있어요';
  }
  if (code === 'email_address_invalid' || code === 'validation_failed') {
    return '이메일 주소를 다시 확인해 주세요';
  }
  return message || '메일을 보내지 못했어요. 다시 시도해 주세요';
}

function comingSoon(name: string) {
  Alert.alert(`${name} 로그인은 곧 열려요`, '준비되는 동안 이메일로 시작해 주세요.');
}

/** 캔버스 R-1, R-1a, R-1b. 시작하기 → 이메일 → 메일 보냄 */
export default function Login() {
  const { linkError } = useAuth();
  const { dong, setDong } = useMyDong();
  const [mode, setMode] = useState<'start' | 'email' | 'sent'>('start');
  const [email, setEmail] = useState('');
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [wait, setWait] = useState(0);
  const [last, setLast] = useState<Method | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(LAST_KEY)
      .then((v) => setLast(METHODS.includes(v as Method) ? (v as Method) : null))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  async function send(address: string) {
    if (!supabase) return;
    const value = address.trim().toLowerCase();
    if (!EMAIL.test(value)) {
      setError('이메일 주소를 다시 확인해 주세요');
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
    AsyncStorage.setItem(LAST_KEY, 'email').catch(() => {});
    hapticSuccess();
    setSentTo(value);
    setWait(RESEND_SECONDS);
    setMode('sent');
  }

  if (mode === 'email') {
    const ok = EMAIL.test(email.trim());
    return (
      <Shell>
        <TopNav onBack={() => setMode('start')} />
        <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView contentContainerStyle={styles.main} keyboardShouldPersistTaps="handled">
            <AppText variant="screenTitle" accessibilityRole="header">
              이메일을 알려 주세요
            </AppText>
            <AppText variant="body" color="fgNeutralSubtle" style={styles.sub}>
              로그인 링크를 보내 드려요. 비밀번호는 없어요
            </AppText>
            <View style={styles.section}>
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
                autoFocus
                onSubmitEditing={() => send(email)}
                help="처음이면 이 메일로 가입돼요"
                error={error ?? linkError}
              />
            </View>
            {__DEV__ ? (
              // 개발 중에만 보여요: Supabase Redirect URLs 목록과 비교하는 용도
              <>
                <AppText variant="tag" color="fgNeutralSubtle" style={styles.dev} selectable>
                  개발용 · 로그인 후 돌아올 주소: {authRedirectUrl}
                </AppText>
                <DevEmailLink />
              </>
            ) : null}
          </ScrollView>
          <BottomCTA insetBottom={false}>
            {ok ? <Button label="로그인 링크 받기" loading={sending} onPress={() => send(email)} /> : <GuideButton label="이메일을 적어 주세요" />}
          </BottomCTA>
        </KeyboardAvoidingView>
      </Shell>
    );
  }

  if (mode === 'sent' && sentTo) {
    return (
      <Shell>
        <TopNav onBack={() => setMode('email')} />
        <View style={styles.done} accessibilityLiveRegion="polite">
          <DoneIcon />
          <AppText variant="screenTitle" accessibilityRole="header">
            메일함을 열어 주세요
          </AppText>
          <AppText variant="body" color="fgNeutralSubtle" style={styles.sub}>
            <AppText variant="bodyStrong">{sentTo}</AppText>으로 로그인 링크를 보냈어요. 이 휴대폰에서 링크를 누르면 바로 들어와요
          </AppText>
          <AppText variant="detail" color="fgNeutralSubtle" style={styles.sub}>
            메일이 안 보이면 스팸함도 확인해 주세요
          </AppText>
          {error ? (
            <AppText variant="detail" color="fgCritical" style={styles.sub}>
              {error}
            </AppText>
          ) : null}
          {__DEV__ ? <DevEmailLink /> : null}
        </View>
        <BottomCTA>
          {Platform.OS === 'ios' ? <Button label="메일 앱 열기" onPress={() => Linking.openURL('message:').catch(() => {})} /> : null}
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
              setError(null);
              setMode('email');
            }}
          />
        </BottomCTA>
      </Shell>
    );
  }

  return (
    <Shell>
      <Pressable accessibilityRole="button" accessibilityLabel={`동네 바꾸기, 지금 ${dong?.name ?? ''}`} onPress={() => setDong(null)} style={styles.place}>
        <Icon name="map-pin" size={size.iconSmall} color="fgNeutralMuted" />
        <AppText variant="label" color="fgNeutralMuted">
          {dong?.name}
        </AppText>
        <Icon name="chevron-down" size={16} color="fgNeutralSubtle" />
      </Pressable>
      <View style={styles.flex}>
        <Hero />
        <View style={styles.heroText}>
          <AppText variant="heroTitle" accessibilityRole="header">
            {'이웃과 나란히\n걷는 산책'}
          </AppText>
          <AppText variant="body" color="fgNeutralSubtle" style={styles.sub}>
            같은 동네 이웃에게 강아지 산책을 맡기고, 맡아 줘요
          </AppText>
        </View>
      </View>
      <BottomCTA>
        {linkError ? (
          // 메일 링크로 돌아왔는데 로그인에 실패했을 때
          <View style={styles.linkError} accessibilityLiveRegion="polite">
            <Icon name="alert" size={16} color="fgCritical" />
            <AppText variant="detail" color="fgCritical" style={styles.flex}>
              {linkError}
            </AppText>
          </View>
        ) : null}
        {/* 로고는 자리 표시예요. 출시 전 각 회사가 준 공식 로고 파일로 바꿔요. */}
        <View>
          {last === 'kakao' ? <Recent name="카카오" /> : null}
          <SsoButton label="카카오로 시작하기" bg="#FEE500" fg="rgba(0,0,0,0.85)" logo="kakao" onPress={() => comingSoon('카카오')} />
        </View>
        {Platform.OS !== 'android' ? (
          <View>
            {last === 'apple' ? <Recent name="Apple" /> : null}
            <SsoButton label="Apple로 계속하기" logo="apple" onPress={() => comingSoon('Apple')} />
          </View>
        ) : null}
        <View style={styles.more} accessibilityLabel="다른 방법으로 시작하기">
          <RoundButton label="네이버" kind="naver" recent={last === 'naver'} onPress={() => comingSoon('네이버')} />
          <RoundButton label="이메일" kind="email" recent={last === 'email'} onPress={() => setMode('email')} />
        </View>
        <AppText variant="tag" color="fgNeutralSubtle" style={styles.terms}>
          시작하면 이용약관과 개인정보 처리방침에 동의하게 돼요
        </AppText>
      </BottomCTA>
    </Shell>
  );
}

function Shell({ children }: { children: ReactNode }) {
  const c = useColors();
  return (
    <SafeAreaView edges={['top']} style={[styles.flex, { backgroundColor: c.bgLayerDefault }]}>
      {children}
    </SafeAreaView>
  );
}

const DOGS = [
  { src: require('@/assets/images/dogs/dubu.jpg'), t: 16, d: 84 },
  { src: require('@/assets/images/dogs/gureum.jpg'), t: 62, d: 76 },
  { src: require('@/assets/images/dogs/kong.jpg'), t: 118, d: 76 },
  { src: require('@/assets/images/dogs/bori.jpg'), t: 164, d: 84 },
];

/** 로고의 웃는 길 위에 동네 강아지 네 마리(캔버스 R-1). 화면 폭에 맞춰 늘어나요. */
function Hero() {
  const c = useColors();
  // 놓인 자리의 폭을 재서 맞춰요(웹의 첫 그림에서는 화면 폭이 0으로 잡혀요)
  const [width, setWidth] = useState(390);
  const w = Math.min(width, 480);
  const k = w / 390;
  const cx = width / 2;
  const cy = 136 * k;
  const rx = 138 * k;
  const ry = 104 * k;
  const pt = (deg: number) => [cx + rx * Math.cos((deg * Math.PI) / 180), cy + ry * Math.sin((deg * Math.PI) / 180)];
  const [x1, y1] = pt(6);
  const [x2, y2] = pt(174);
  return (
    <View style={{ width: '100%', height: 300 * k }} accessible={false} onLayout={(e) => setWidth(e.nativeEvent.layout.width || 390)}>
      <Svg width={width} height={300 * k} style={StyleSheet.absoluteFill}>
        <Path d={`M${x1} ${y1} A ${rx} ${ry} 0 0 1 ${x2} ${y2}`} stroke={c.bgBrandWeak} strokeWidth={30 * k} strokeLinecap="round" fill="none" />
      </Svg>
      {DOGS.map((d, i) => {
        const [x, y] = pt(d.t);
        const s = d.d * k;
        return (
          <Image
            key={i}
            source={d.src}
            contentFit="cover"
            style={{ position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: 9999, borderWidth: 4, borderColor: c.bgLayerDefault }}
          />
        );
      })}
    </View>
  );
}

/** 다시 온 사람에게 지난번 방법을 알려 주는 말풍선 */
function Recent({ name }: { name: string }) {
  const c = useColors();
  return (
    <View style={styles.recentWrap} pointerEvents="none">
      <View style={[styles.recent, { backgroundColor: c.bgLayerFloating, borderColor: c.strokeNeutralSubtle }]}>
        <AppText variant="tag" color="fgNeutralMuted">
          최근에 {name}로 로그인했어요
        </AppText>
      </View>
    </View>
  );
}

type SsoProps = { label: string; logo: 'kakao' | 'apple'; bg?: string; fg?: string; onPress: () => void };

/** 카카오·Apple 큰 버튼(components.md SocialLoginButton). 브랜드 색이라 누름은 크기로만 보여요. */
function SsoButton({ label, logo, bg, fg, onPress }: SsoProps) {
  const c = useColors();
  const color = fg ?? c.fgOnNeutralSolid;
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint="준비 중이에요"
      scale={0.98}
      onPress={onPress}
      style={[styles.sso, { backgroundColor: bg ?? c.bgNeutralSolid }]}>
      <View style={styles.ssoLogo}>
        <Svg width={20} height={20} viewBox="0 0 20 20">
          {logo === 'kakao' ? (
            <Path fill={color} d="M10 2.5C5.3 2.5 1.5 5.5 1.5 9.2c0 2.4 1.6 4.5 4 5.7l-.9 3.2c-.1.3.3.5.5.3l3.8-2.5c.4 0 .7.1 1.1.1 4.7 0 8.5-3 8.5-6.8S14.7 2.5 10 2.5z" />
          ) : (
            <Path
              fill={color}
              d="M14.6 10.6c0-2.2 1.8-3.2 1.9-3.3-1-1.5-2.6-1.7-3.2-1.7-1.3-.1-2.6.8-3.3.8-.7 0-1.7-.8-2.8-.8-1.5 0-2.8.9-3.6 2.2-1.5 2.6-.4 6.5 1.1 8.7.7 1 1.6 2.2 2.7 2.2s1.5-.7 2.8-.7 1.7.7 2.8.7c1.2 0 1.9-1.1 2.6-2.1.8-1.2 1.2-2.4 1.2-2.4s-2.2-.9-2.2-3.6zM12.5 4.1c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.6.6-1.1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2z"
            />
          )}
        </Svg>
      </View>
      <AppText variant="buttonLarge" style={{ color }}>
        {label}
      </AppText>
    </PressableScale>
  );
}

type RoundProps = { label: string; kind: 'naver' | 'email'; recent: boolean; onPress: () => void };

/** 네이버·이메일 원형 버튼(56) */
function RoundButton({ label, kind, recent, onPress }: RoundProps) {
  const c = useColors();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${label}로 시작하기`} onPress={onPress} style={styles.round}>
      {({ pressed }) => (
        <>
          <View
            style={[
              styles.roundIcon,
              {
                backgroundColor: kind === 'naver' ? '#03C75A' : pressed ? c.bgNeutralWeakPressed : c.bgNeutralWeak,
                transform: [{ scale: pressed ? 0.97 : 1 }],
              },
            ]}>
            {kind === 'naver' ? (
              <AppText variant="price" style={styles.naver}>
                N
              </AppText>
            ) : (
              <Icon name="mail" />
            )}
          </View>
          <AppText variant="tag" color={recent ? 'fgNeutral' : 'fgNeutralMuted'}>
            {recent ? `${label} · 최근` : label}
          </AppText>
        </>
      )}
    </Pressable>
  );
}

function DoneIcon() {
  const c = useColors();
  return (
    <View style={[styles.doneIcon, { backgroundColor: c.bgNeutralWeak }]}>
      <Icon name="mail" size={28} />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  main: { paddingHorizontal: spacing.gutter, paddingTop: spacing.x3, paddingBottom: spacing.x8 },
  place: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: spacing.x1, minHeight: 44, paddingHorizontal: spacing.gutter },
  sub: { marginTop: spacing.stackTitle },
  section: { marginTop: spacing.stackSection },
  dev: { marginTop: spacing.x6 },
  heroText: { flex: 1, justifyContent: 'flex-end', paddingHorizontal: spacing.gutter, paddingBottom: spacing.x10 },
  sso: { height: size.buttonLarge, borderRadius: radius.r4, alignItems: 'center', justifyContent: 'center' },
  ssoLogo: { position: 'absolute', left: spacing.x5, width: 20, height: 20 },
  recentWrap: { position: 'absolute', top: -36, left: 0, right: 0, alignItems: 'center', zIndex: 1 },
  recent: { paddingHorizontal: spacing.x3, paddingVertical: spacing.x1 + 2, borderRadius: 9999, borderWidth: 1 },
  more: { flexDirection: 'row', justifyContent: 'center', gap: spacing.x6, marginTop: spacing.x3 },
  round: { alignItems: 'center', gap: spacing.x2 },
  roundIcon: { width: 56, height: 56, borderRadius: 9999, alignItems: 'center', justifyContent: 'center' },
  naver: { color: '#FFFFFF' },
  terms: { textAlign: 'center', marginTop: spacing.x5 },
  linkError: { flexDirection: 'row', gap: spacing.x1, marginBottom: spacing.x6 },
  done: { flex: 1, justifyContent: 'center', paddingHorizontal: spacing.gutter },
  doneIcon: { width: 64, height: 64, borderRadius: 9999, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.x6 },
});
