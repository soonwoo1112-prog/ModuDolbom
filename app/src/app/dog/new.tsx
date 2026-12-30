import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { TextField } from '@/components/TextField';
import { TopNav } from '@/components/TopNav';
import { useAuth } from '@/lib/auth';
import { addDog, DOG_SIZES, type DogSize } from '@/lib/dogs';
import { isSupabaseConfigured } from '@/lib/supabase';
import { radius, size, spacing, useColors } from '@/theme';

const THIS_YEAR = new Date().getFullYear();

/**
 * 강아지 등록하기. 캔버스 1R-새의 "이름과 사진이면 충분해요"에 맞춰 꼭 필요한 것만 받아요.
 * 성격, 건강 같은 나머지는 강아지 프로필 수정(캔버스 16-1)에서 채워요. 사진은 Storage를 연결하면 붙여요.
 */
export default function NewDog() {
  const c = useColors();
  const { session } = useAuth();
  const [name, setName] = useState('');
  const [dogSize, setDogSize] = useState<DogSize | null>(null);
  const [breed, setBreed] = useState('');
  const [birthYear, setBirthYear] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const year = birthYear.trim() ? Number(birthYear) : null;
  const yearInvalid = year !== null && (!Number.isInteger(year) || year < 1990 || year > THIS_YEAR);
  const ready = name.trim().length > 0 && !!dogSize && !yearInvalid;

  async function save() {
    if (!ready || !dogSize) return;
    if (!isSupabaseConfigured) {
      router.back();
      return;
    }
    const ownerId = session?.user.id;
    if (!ownerId) return;
    setSaving(true);
    setError(null);
    const { error: err } = await addDog(
      {
        name: name.trim(),
        size: dogSize,
        breed: breed.trim() || null,
        birth_year: year,
        notes: notes.trim() || null,
      },
      ownerId,
    );
    setSaving(false);
    if (err) {
      setError('저장하지 못했어요. 다시 시도해 주세요.');
      return;
    }
    router.back();
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.bgLayerDefault }]}>
      <TopNav title="강아지 등록" />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.main} keyboardShouldPersistTaps="handled">
          <TextField label="이름" value={name} onChangeText={setName} placeholder="예: 보리" maxLength={20} />

          <View style={styles.field}>
            <AppText variant="label" color="fgNeutralMuted">
              몸 크기
            </AppText>
            <View style={styles.seg} accessibilityRole="radiogroup">
              {DOG_SIZES.map((s) => {
                const on = dogSize === s.id;
                return (
                  <Pressable
                    key={s.id}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: on }}
                    onPress={() => setDogSize(s.id)}
                    style={[
                      styles.segItem,
                      {
                        borderColor: on ? c.strokeBrandSolid : c.strokeNeutralWeak,
                        backgroundColor: on ? c.bgBrandWeak : c.bgLayerDefault,
                      },
                    ]}>
                    <AppText variant="bodyStrong" color={on ? 'fgBrand' : 'fgNeutral'}>
                      {s.label}
                    </AppText>
                    <AppText variant="tag" color="fgNeutralSubtle">
                      {s.note}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>
            <AppText variant="detail" color="fgNeutralSubtle">
              크기에 맞는 시터를 찾을 때 써요
            </AppText>
          </View>

          <TextField label="견종 (선택)" value={breed} onChangeText={setBreed} placeholder="예: 진돗개 믹스" maxLength={30} />
          <TextField
            label="태어난 해 (선택)"
            value={birthYear}
            onChangeText={(v) => setBirthYear(v.replace(/[^0-9]/g, ''))}
            placeholder={`예: ${THIS_YEAR - 3}`}
            keyboardType="number-pad"
            maxLength={4}
            error={yearInvalid ? `1990년부터 ${THIS_YEAR}년 사이로 적어 주세요.` : null}
          />
          <TextField
            label="산책할 때 알아 두세요 (선택)"
            value={notes}
            onChangeText={setNotes}
            placeholder="예: 길에 떨어진 음식을 주워 먹으려고 해요"
            multiline
            style={styles.notes}
            maxLength={500}
          />
          {error ? (
            <AppText variant="detail" color="fgCritical">
              {error}
            </AppText>
          ) : null}
        </ScrollView>
        <View style={[styles.cta, { borderTopColor: c.strokeNeutralSubtle }]}>
          <Button label="저장하기" loading={saving} disabled={!ready} onPress={save} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  main: { paddingHorizontal: spacing.x4, paddingTop: spacing.x3, paddingBottom: spacing.x8, gap: spacing.x5 },
  field: { gap: spacing.x1_5 },
  seg: { flexDirection: 'row', gap: spacing.x2 },
  segItem: {
    flex: 1,
    minHeight: size.buttonLarge,
    borderRadius: radius.r3,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.x2,
  },
  notes: { height: 96, paddingTop: spacing.x3, textAlignVertical: 'top' },
  cta: { paddingHorizontal: spacing.x4, paddingTop: spacing.x3, paddingBottom: spacing.x4, borderTopWidth: StyleSheet.hairlineWidth },
});
