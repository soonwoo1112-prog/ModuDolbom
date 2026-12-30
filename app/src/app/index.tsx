import { router, type Href } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { isSupabaseConfigured } from '@/lib/supabase';
import { radius, size, spacing, useColors, type ColorName } from '@/theme';

/**
 * 개발용 첫 화면: 보호자 화면과 시터 화면 중 하나로 들어가요.
 * 로그인과 역할 선택(캔버스 계정 화면)을 만들면 이 화면을 바꿔요.
 */
export default function DevEntry() {
  const c = useColors();
  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.bgLayerDefault }]}>
      <View style={styles.top}>
        <AppText variant="tag" color="fgBrand">
          개발 미리보기
        </AppText>
        <AppText variant="screenTitle" accessibilityRole="header">
          어떤 화면을 볼까요?
        </AppText>
        <AppText variant="detail" color="fgNeutralSubtle">
          {isSupabaseConfigured
            ? '서버(Supabase)에 연결돼 있어요.'
            : '서버(Supabase)는 아직 연결 전이에요. 화면만 둘러볼 수 있어요.'}
        </AppText>
      </View>

      <View style={styles.actions}>
        <EntryButton href="/guardian" label="보호자로 둘러보기" bg="bgBrandSolid" pressedBg="bgBrandSolidPressed" fg="fgOnBrandSolid" />
        <EntryButton href="/sitter" label="시터로 둘러보기" bg="bgNeutralWeak" pressedBg="bgNeutralWeakPressed" fg="fgNeutral" />
      </View>
    </SafeAreaView>
  );
}

type EntryButtonProps = {
  href: Href;
  label: string;
  bg: ColorName;
  pressedBg: ColorName;
  fg: ColorName;
};

function EntryButton({ href, label, bg, pressedBg, fg }: EntryButtonProps) {
  const c = useColors();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push(href)}
      style={({ pressed }) => [styles.button, { backgroundColor: c[pressed ? pressedBg : bg] }]}>
      <AppText variant="bodyStrong" color={fg}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, paddingHorizontal: spacing.x4, justifyContent: 'space-between' },
  top: { paddingTop: spacing.x14, gap: spacing.x2 },
  actions: { gap: spacing.x2, paddingBottom: spacing.x4 },
  button: {
    height: size.buttonLarge,
    borderRadius: radius.r3,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
