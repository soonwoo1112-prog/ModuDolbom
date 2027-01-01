import 'react-native-url-polyfill/auto';

import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { ActivityIndicator, useColorScheme, View } from 'react-native';

import { AuthProvider, useAuth } from '@/lib/auth';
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
 * - 가입까지 마침: 보호자·시터 탭
 * Supabase가 연결되지 않은 미리보기에서는 로그인 없이 모든 화면을 둘러봐요.
 */
function RootStack() {
  const { ready, session, profile } = useAuth();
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

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!signedIn && !dong}>
        <Stack.Screen name="area" />
      </Stack.Protected>
      <Stack.Protected guard={!signedIn && !!dong}>
        <Stack.Screen name="login" />
      </Stack.Protected>
      <Stack.Protected guard={signedIn && !joined}>
        <Stack.Screen name="onboarding" />
      </Stack.Protected>
      <Stack.Protected guard={signedIn && joined}>
        <Stack.Screen name="index" />
        <Stack.Screen name="guardian" />
        <Stack.Screen name="sitter" />
        <Stack.Screen name="dog/new" />
      </Stack.Protected>
      <Stack.Screen name="auth/callback" />
    </Stack>
  );
}
