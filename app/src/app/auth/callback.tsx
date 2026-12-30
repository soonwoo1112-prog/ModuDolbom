import { Redirect } from 'expo-router';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { useAuth } from '@/lib/auth';
import { spacing, useColors } from '@/theme';

/**
 * 메일의 로그인 링크를 누르면 앱이 이 화면으로 열려요.
 * 실제 로그인은 AuthProvider가 주소를 읽어서 처리하고, 이 화면은 그동안 보여요.
 * 실패하면 로그인 화면으로 돌아가고, 이유는 이메일 입력칸 아래에 보여요.
 */
export default function AuthCallback() {
  const c = useColors();
  const { session, linkError } = useAuth();

  if (session) return <Redirect href="/" />;
  if (linkError) return <Redirect href="/login" />;

  return (
    <View style={[styles.wrap, { backgroundColor: c.bgLayerDefault }]}>
      <ActivityIndicator color={c.fgBrand} />
      <AppText variant="body" color="fgNeutralSubtle">
        로그인하고 있어요
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.x3, padding: spacing.x4 },
});
