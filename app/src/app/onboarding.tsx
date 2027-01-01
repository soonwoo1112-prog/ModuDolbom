import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { BottomCTA } from '@/components/BottomCTA';
import { Button, GuideButton } from '@/components/Button';
import { ChoiceCard, ChoiceStack } from '@/components/Choice';
import type { IconName } from '@/components/Icon';
import { TextField } from '@/components/TextField';
import { TopNav } from '@/components/TopNav';
import { useAuth } from '@/lib/auth';
import { useMyDong } from '@/lib/my-dong';
import { supabase } from '@/lib/supabase';
import { hapticSuccess } from '@/lib/haptics';
import { spacing, useColors } from '@/theme';

type Role = 'guardian' | 'sitter';

/** 캔버스 20-1. 역할 고르기의 문구 그대로 */
const ROLES: { id: Role; icon: IconName; title: string; body: string }[] = [
  { id: 'guardian', icon: 'paw', title: '산책을 맡길래요', body: '바쁜 날, 같은 동네 이웃에게 강아지 산책을 부탁해요' },
  { id: 'sitter', icon: 'footprints', title: '산책을 맡아 줄래요', body: '시간 날 때 이웃 강아지를 산책시키고 돈을 받아요' },
];

/**
 * 처음 로그인한 사람의 가입: 1) 역할 고르기 2) 이름.
 * 본인 인증, 동네 인증(캔버스 20-2, 20-3)은 인증 서비스를 계약한 뒤에 이 사이에 넣어요.
 */
export default function Onboarding() {
  const c = useColors();
  const { session, refreshProfile, signOut } = useAuth();
  const { dong } = useMyDong();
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
      setError('이름은 1~20자로 적어 주세요');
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
      // 로그인 전에 고른 동네. 실제로 사는지는 나중에 거주지 인증으로 확인해요
      ...(dong ? { neighborhood: dong.name } : null),
    });
    if (profileError) {
      setSaving(false);
      setError('저장하지 못했어요. 다시 시도해 주세요');
      return;
    }
    if (role === 'sitter') {
      // 시터는 가입 신청 상태로 시작해요. 승인은 운영팀이 해요.
      const { error: sitterError } = await supabase
        .from('sitter_profiles')
        .upsert({ user_id: userId }, { onConflict: 'user_id', ignoreDuplicates: true });
      if (sitterError) {
        setSaving(false);
        setError('시터 신청을 저장하지 못했어요. 다시 시도해 주세요');
        return;
      }
    }
    hapticSuccess();
    await refreshProfile();
    setSaving(false);
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.bgLayerDefault }]}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <TopNav
          right={`${step}/2`}
          backLabel={step === 1 ? '로그아웃하고 처음으로' : '뒤로 가기'}
          onBack={() => (step === 1 ? signOut() : setStep(1))}
        />

        <ScrollView contentContainerStyle={styles.main} keyboardShouldPersistTaps="handled">
          {step === 1 ? (
            <>
              <AppText variant="screenTitle" accessibilityRole="header">
                어떻게 함께할까요?
              </AppText>
              <AppText variant="body" color="fgNeutralSubtle" style={styles.sub}>
                나중에 더보기에서 다른 역할도 시작할 수 있어요
              </AppText>
              <View style={styles.section}>
                <ChoiceStack label="역할">
                  {ROLES.map((r) => (
                    <ChoiceCard key={r.id} icon={r.icon} title={r.title} body={r.body} on={role === r.id} onPress={() => setRole(r.id)} />
                  ))}
                </ChoiceStack>
              </View>
            </>
          ) : (
            <>
              <AppText variant="screenTitle" accessibilityRole="header">
                어떻게 불러 드릴까요?
              </AppText>
              <AppText variant="body" color="fgNeutralSubtle" style={styles.sub}>
                {role === 'sitter' ? '보호자에게 시터 이름으로 보여요' : '시터와 이웃에게 보호자 이름으로 보여요'}
              </AppText>
              <View style={styles.section}>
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
                  help="20자까지 적을 수 있어요"
                  error={error}
                />
              </View>
            </>
          )}
        </ScrollView>

        <BottomCTA>
          {step === 1 ? (
            role ? (
              <Button label={role === 'sitter' ? '시터로 시작하기' : '보호자로 시작하기'} onPress={() => setStep(2)} />
            ) : (
              <GuideButton label="하나를 골라 주세요" />
            )
          ) : name.trim() ? (
            <Button label="모두돌봄 시작하기" loading={saving} onPress={finish} />
          ) : (
            <GuideButton label="이름을 적어 주세요" />
          )}
        </BottomCTA>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  main: { paddingHorizontal: spacing.gutter, paddingTop: spacing.x3, paddingBottom: spacing.x8 },
  sub: { marginTop: spacing.stackTitle },
  section: { marginTop: spacing.stackSection },
});
