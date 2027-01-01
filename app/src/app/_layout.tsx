import 'react-native-url-polyfill/auto';

import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { ActivityIndicator, useColorScheme, View } from 'react-native';

import { AuthProvider, useAuth } from '@/lib/auth';
import { homeRoute } from '@/lib/home-route';
import { MyDongProvider, useMyDong } from '@/lib/my-dong';
import { isSupabaseConfigured } from '@/lib/supabase';
import { colors, FONT_FILES } from '@/theme';

// SUIT 글꼴을 다 불러올 때까지 스플래시 화면을 그대로 둬요
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const scheme = useColorScheme();
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  const c = scheme === 'dark' ? colors.dark : colors.light;
  const [fontsLoaded, fontError] = useFonts(FONT_FILES);
  const fontsDone = fontsLoaded || !!fontError;

  useEffect(() => {
    if (fontsDone) SplashScreen.hide();
  }, [fontsDone]);

  // 글꼴을 못 불러와도(fontError) 기기 글꼴로 계속 열어요
  if (!fontsDone) return null;

  return (
    <ThemeProvider
      value={{
        ...base,
        colors: {
          ...base.colors,
          primary: c.fgBrand,
          background: c.bgLayerDefault,
          card: c.bgLayerDefault,
          text: c.fgNeutral,
          border: c.strokeNeutralSubtle,
        },
      }}>
      <StatusBar style="auto" />
      <AuthProvider>
        <MyDongProvider>
          <RootStack />
        </MyDongProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

/**
 * 로그인 상태에 따라 갈 수 있는 화면을 나눠요.
 * - 로그인 안 함: 동네를 먼저 고르고, 열린 동네면 로그인 화면
 * - 로그인했지만 가입 전: 역할·이름 고르기
 * - 가입까지 마침: 역할에 맞는 탭. 역할이 둘이면 첫 화면에서 골라요
 * Supabase가 연결되지 않은 미리보기에서는 로그인 없이 모든 화면을 둘러봐요.
 */
function RootStack() {
  const { ready, session, profile, profileReady } = useAuth();
  const { ready: dongReady, dong } = useMyDong();
  const scheme = useColorScheme();
  const c = scheme === 'dark' ? colors.dark : colors.light;

  if (!ready || !dongReady) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: c.bgLayerDefault }}>
        <ActivityIndicator color={c.fgBrand} />
      </View>
    );
  }

  const preview = !isSupabaseConfigured;
  const signedIn = preview || !!session;
  const joined = preview || !!profile;
  const home = homeRoute({ signedIn, joined, hasDong: !!dong, profile });

  // redirectTo가 꼭 있어야 해요. 없으면 로그인이나 가입이 끝나는 순간의 이동이 버려져서 빈 화면에 멈춰요.
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={home === 'area'} redirectTo={home}>
        <Stack.Screen name="area" />
      </Stack.Protected>
      <Stack.Protected guard={home === 'login'} redirectTo={home}>
        <Stack.Screen name="login" />
      </Stack.Protected>
      <Stack.Protected guard={home === 'onboarding'} redirectTo={home}>
        <Stack.Screen name="onboarding" />
      </Stack.Protected>
      <Stack.Protected guard={home === 'index'} redirectTo={home}>
        <Stack.Screen name="index" />
      </Stack.Protected>
      <Stack.Protected guard={signedIn && joined} redirectTo={home}>
        <Stack.Screen name="guardian" />
        <Stack.Screen name="sitter" />
        <Stack.Screen name="dog/new" />
        <Stack.Screen name="sitter-settings" />
      </Stack.Protected>
      <Stack.Protected guard={!signedIn || !profileReady} redirectTo={home}>
        <Stack.Screen name="auth/callback" />
      </Stack.Protected>
    </Stack>
  );
}
