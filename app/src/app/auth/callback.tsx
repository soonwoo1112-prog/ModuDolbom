import * as Linking from 'expo-linking';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { signInWithCode, useAuth } from '@/lib/auth';
import { useMyDong } from '@/lib/my-dong';
import { spacing, useColors } from '@/theme';

/** 이만큼 지나도 로그인이 안 되면 다시 받기 버튼을 보여 줘요 */
const SLOW_MS = 12000;

/**
 * 메일의 로그인 링크를 누르면 앱이 이 화면으로 열려요.
 * 실제 로그인은 AuthProvider가 주소를 읽어서 처리하고, 이 화면은 그동안 보여요.
 * 로그인되면 가입을 마친 사람은 첫 화면으로, 처음인 사람은 가입(역할 고르기)으로 가요.
 * 실패하면 로그인 화면으로 돌아가고, 이유는 로그인 화면에 보여요.
 */
export default function AuthCallback() {
  const c = useColors();
  const { session, profile, profileReady, linkError } = useAuth();
  const { dong } = useMyDong();
  // 동네를 아직 안 골랐으면 로그인 화면이 없어서 동네 고르기로 가요
  const loginHref = dong ? '/login' : '/area';
  const [slow, setSlow] = useState(false);
  const [codeError, setCodeError] = useState<string | null>(null);
  const { code } = useLocalSearchParams<{ code?: string }>();
  const tried = useRef(false);
  const lastUrl = Linking.useLinkingURL();

  // 보통은 AuthProvider가 주소를 읽어 로그인해요. 3초가 지나도 로그인이 안 됐고
  // 화면 주소에 code가 있으면 여기서 한 번 더 시도해요(같은 code는 한 번만).
  useEffect(() => {
    if (session || !code || tried.current) return;
    const t = setTimeout(() => {
      if (tried.current) return;
      tried.current = true;
      signInWithCode(String(code)).then((err) => err && setCodeError(err));
    }, 3000);
    return () => clearTimeout(t);
  }, [code, session]);

  useEffect(() => {
    const t = setTimeout(() => setSlow(true), SLOW_MS);
    return () => clearTimeout(t);
  }, []);

  if (session && profileReady) return <Redirect href={profile ? '/' : '/onboarding'} />;
  if (linkError || codeError) return <Redirect href={loginHref} />;

  return (
    <View style={[styles.wrap, { backgroundColor: c.bgLayerDefault }]}>
      <ActivityIndicator color={c.fgBrand} />
      <AppText variant="body" color="fgNeutralSubtle">
        로그인하고 있어요
      </AppText>
      {slow ? (
        <View style={styles.slow}>
          <AppText variant="detail" color="fgNeutralSubtle" style={styles.center}>
            생각보다 오래 걸려요. 인터넷 연결을 확인하거나 메일을 다시 받아 주세요
          </AppText>
          <Button variant="neutral" size="medium" label="로그인 화면으로" onPress={() => router.replace(loginHref)} />
          {__DEV__ ? (
            // 개발 중에만: 앱이 받은 주소(로그인이 안 될 때 원인을 찾는 용도)
            <AppText variant="tag" color="fgNeutralSubtle" style={styles.center} selectable>
              개발용 · 받은 주소: {lastUrl ?? '없음'} · code: {code ? '있음' : '없음'}
            </AppText>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.x3, padding: spacing.gutter },
  slow: { marginTop: spacing.x6, gap: spacing.x4, alignItems: 'center' },
  center: { textAlign: 'center' },
});
