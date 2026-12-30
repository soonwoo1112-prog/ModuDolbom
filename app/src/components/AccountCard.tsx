import { StyleSheet, View } from 'react-native';

import { useAuth } from '@/lib/auth';
import { isSupabaseConfigured } from '@/lib/supabase';
import { radius, spacing, useColors } from '@/theme';

import { AppText } from './AppText';
import { Button } from './Button';

/** 더보기 맨 위: 내 이름, 로그인한 이메일, 로그아웃 */
export function AccountCard() {
  const c = useColors();
  const { session, profile, signOut } = useAuth();

  if (!isSupabaseConfigured) return null;

  return (
    <View style={[styles.card, { backgroundColor: c.bgLayerBasement }]}>
      <View style={styles.text}>
        <AppText variant="cardTitle">{profile?.display_name ?? '이름 없음'}</AppText>
        <AppText variant="detail" color="fgNeutralSubtle">
          {session?.user.email ?? ''}
        </AppText>
      </View>
      <Button variant="neutral" label="로그아웃" onPress={signOut} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.r4, padding: spacing.x4, gap: spacing.x3 },
  text: { gap: spacing.x0_5 },
});
