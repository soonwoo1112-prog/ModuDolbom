import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { TextField } from '@/components/TextField';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/lib/supabase';
import { radius, spacing, useColors } from '@/theme';

type Role = 'guardian' | 'sitter';

/** 캔버스 20-1. 역할 고르기의 문구 그대로 */
const ROLES: { id: Role; title: string; body: string }[] = [
  { id: 'guardian', title: '산책을 맡길래요', body: '바쁜 날, 같은 동네 이웃에게 강아지 산책을 부탁해요' },
  { id: 'sitter', title: '산책을 맡아 줄래요', body: '시간 날 때 이웃 강아지를 산책시키고 돈을 받아요' },
];

/**
 * 처음 로그인한 사람의 가입: 1) 역할 고르기 2) 이름.
 * 본인 인증, 동네 인증(캔버스 20-2, 20-3)은 인증 서비스를 계약한 뒤에 이 사이에 넣어요.
 */
export default function Onboarding() {
  const c = useColors();
  const { session, refreshProfile, signOut } = useAuth();
  const [step, setStep] = useState<1 | 2>(1);
  const [role, setRole] = useState<Role | null>(null);
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function finish() {
    const userId = session?.user.id;
    if (!supabase || !userId || !role) return;
    const displayName = name.trim();
    if (displayName.length < 1 || displayName.length > 20) {
      setError('이름은 1~20자로 적어 주세요.');
      return;
    }
    setSaving(true);
    setError(null);
    // 다시 눌러도 안전하게: 프로필은 덮어쓰고, 시터 신청은 이미 있으면 그대로 둬요.
    const { error: profileError } = await supabase.from('profiles').upsert({
      id: userId,
      display_name: displayName,
      is_guardian: role === 'guardian',
      is_sitter: role === 'sitter',
    });
    if (profileError) {
      setSaving(false);
      setError('저장하지 못했어요. 다시 시도해 주세요.');
      return;
    }
    if (role === 'sitter') {
      // 시터는 가입 신청 상태로 시작해요. 승인은 운영팀이 해요.
      const { error: sitterError } = await supabase
        .from('sitter_profiles')
        .upsert({ user_id: userId }, { onConflict: 'user_id', ignoreDuplicates: true });
      if (sitterError) {
        setSaving(false);
        setError('시터 신청을 저장하지 못했어요. 다시 시도해 주세요.');
        return;
      }
    }
    await refreshProfile();
    setSaving(false);
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.bgLayerDefault }]}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.topnav}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={step === 1 ? '로그아웃하고 처음으로' : '뒤로 가기'}
            hitSlop={12}
            onPress={() => (step === 1 ? signOut() : setStep(1))}>
            <AppText variant="bodyStrong" color="fgNeutralMuted">
              ‹ 뒤로
            </AppText>
          </Pressable>
          <AppText variant="label" color="fgNeutralSubtle">
            {step}/2
          </AppText>
        </View>

        <ScrollView contentContainerStyle={styles.main} keyboardShouldPersistTaps="handled">
          {step === 1 ? (
            <>
              <AppText variant="screenTitle" accessibilityRole="header">
                어떻게 함께할까요?
              </AppText>
              <AppText variant="body" color="fgNeutralSubtle">
                나중에 더보기에서 다른 역할도 시작할 수 있어요
              </AppText>
              <View style={styles.roles} accessibilityRole="radiogroup">
                {ROLES.map((r) => {
                  const on = role === r.id;
                  return (
                    <Pressable
                      key={r.id}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: on }}
                      onPress={() => setRole(r.id)}
                      style={({ pressed }) => [
                        styles.role,
                        {
                          borderColor: on ? c.strokeBrandSolid : c.strokeNeutralWeak,
                          backgroundColor: on ? c.bgBrandWeak : pressed ? c.bgNeutralWeak : c.bgLayerDefault,
                        },
                      ]}>
                      <View style={styles.roleText}>
                        <AppText variant="cardTitle">{r.title}</AppText>
                        <AppText variant="detail" color="fgNeutralSubtle">
                          {r.body}
                        </AppText>
                      </View>
                      <View
                        style={[
                          styles.tick,
                          { borderColor: on ? c.strokeBrandSolid : c.strokeNeutralWeak, backgroundColor: on ? c.bgBrandSolid : 'transparent' },
                        ]}>
                        {on ? (
                          <AppText variant="tag" color="fgOnBrandSolid">
                            ✓
                          </AppText>
                        ) : null}
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </>
          ) : (
            <>
              <AppText variant="screenTitle" accessibilityRole="header">
                어떻게 불러 드릴까요?
              </AppText>
              <AppText variant="body" color="fgNeutralSubtle">
                {role === 'sitter' ? '보호자에게 시터 이름으로 보여요' : '시터와 이웃에게 보호자 이름으로 보여요'}
              </AppText>
              <View style={styles.roles}>
                <TextField
                  label="이름"
                  value={name}
                  onChangeText={(v) => {
                    setName(v);
                    if (error) setError(null);
                  }}
                  placeholder="예: 김하늘"
                  maxLength={20}
                  autoFocus
                  returnKeyType="done"
                  onSubmitEditing={finish}
                  error={error}
                />
              </View>
            </>
          )}
        </ScrollView>

        <View style={styles.cta}>
          {step === 1 ? (
            <Button
              label={role === 'sitter' ? '시터로 시작하기' : role === 'guardian' ? '보호자로 시작하기' : '하나를 골라 주세요'}
              disabled={!role}
              onPress={() => setStep(2)}
            />
          ) : (
            <Button label="모두돌봄 시작하기" loading={saving} disabled={!name.trim()} onPress={finish} />
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  topnav: {
    height: 56,
    paddingHorizontal: spacing.x4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  main: { paddingHorizontal: spacing.x4, paddingTop: spacing.x5, gap: spacing.x2 },
  roles: { marginTop: spacing.x6, gap: spacing.x3 },
  role: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.x3,
    padding: spacing.x4,
    borderRadius: radius.r4,
    borderWidth: 1,
  },
  roleText: { flex: 1, gap: spacing.x1 },
  tick: {
    width: 24,
    height: 24,
    borderRadius: radius.full,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cta: { paddingHorizontal: spacing.x4, paddingBottom: spacing.x4 },
});
