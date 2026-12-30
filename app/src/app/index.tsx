import { Redirect, router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { useAuth } from '@/lib/auth';
import { isSupabaseConfigured } from '@/lib/supabase';
import { spacing, useColors } from '@/theme';

/**
 * 첫 화면: 역할에 맞는 탭으로 보내요.
 * 보호자이면서 시터이거나, 서버 없이 둘러보는 미리보기일 때만 어느 쪽으로 갈지 고르게 해요.
 */
export default function Home() {
  const c = useColors();
  const { profile } = useAuth();

  if (profile?.is_guardian && !profile.is_sitter) return <Redirect href="/guardian" />;
  if (profile?.is_sitter && !profile.is_guardian) return <Redirect href="/sitter" />;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.bgLayerDefault }]}>
      <View style={styles.top}>
        <AppText variant="tag" color="fgBrand">
          {isSupabaseConfigured ? `${profile?.display_name ?? ''}님` : '개발 미리보기'}
        </AppText>
        <AppText variant="screenTitle" accessibilityRole="header">
          어떤 화면을 볼까요?
        </AppText>
        {!isSupabaseConfigured ? (
          <AppText variant="detail" color="fgNeutralSubtle">
            서버(Supabase)는 아직 연결 전이에요. 화면만 둘러볼 수 있어요.
          </AppText>
        ) : null}
      </View>

      <View style={styles.actions}>
        <Button label="보호자로 둘러보기" onPress={() => router.push('/guardian')} />
        <Button variant="neutral" label="시터로 둘러보기" onPress={() => router.push('/sitter')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, paddingHorizontal: spacing.x4, justifyContent: 'space-between' },
  top: { paddingTop: spacing.x14, gap: spacing.x2 },
  actions: { gap: spacing.x2, paddingBottom: spacing.x4 },
});
