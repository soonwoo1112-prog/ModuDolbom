import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { BottomCTA } from '@/components/BottomCTA';
import { Button, GuideButton } from '@/components/Button';
import { Segmented } from '@/components/Choice';
import { DogPhoto } from '@/components/DogPhoto';
import { TextField } from '@/components/TextField';
import { TopNav } from '@/components/TopNav';
import { useAuth } from '@/lib/auth';
import { addDog, DOG_SIZES, type DogSize } from '@/lib/dogs';
import { isSupabaseConfigured } from '@/lib/supabase';
import { hapticSuccess } from '@/lib/haptics';
import { spacing, useColors } from '@/theme';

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
      setError('저장하지 못했어요. 다시 시도해 주세요');
      return;
    }
    hapticSuccess();
    router.back();
  }

  const guide = !name.trim() ? '이름을 적어 주세요' : !dogSize ? '몸 크기를 골라 주세요' : '태어난 해를 확인해 주세요';

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.bgLayerDefault }]}>
      <TopNav title="강아지 등록" />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.main} keyboardShouldPersistTaps="handled">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="사진 넣기, 선택"
            onPress={() => Alert.alert('사진은 곧 넣을 수 있어요', '지금은 이름과 크기만 저장해요.')}
            style={styles.photo}>
            <DogPhoto id="new" size={120} mine />
            <AppText variant="buttonSmall" color="fgNeutralMuted" style={styles.photoLabel}>
              사진 넣기
            </AppText>
          </Pressable>

          <TextField label="이름" value={name} onChangeText={setName} placeholder="예: 보리" maxLength={20} />

          <View style={styles.field}>
            <AppText variant="label" color="fgNeutralMuted">
              몸 크기
            </AppText>
            <Segmented
              label="몸 크기"
              items={DOG_SIZES.map((s) => ({ id: s.id, label: s.label, note: s.note }))}
              value={dogSize}
              onChange={(id) => setDogSize(id as DogSize)}
            />
            <AppText variant="detail" color="fgNeutralSubtle">
              크기에 맞는 시터를 찾을 때 써요
            </AppText>
          </View>

          <TextField label="견종" optional value={breed} onChangeText={setBreed} placeholder="예: 진돗개 믹스" maxLength={30} />
          <TextField
            label="태어난 해"
            optional
            value={birthYear}
            onChangeText={(v) => setBirthYear(v.replace(/[^0-9]/g, ''))}
            placeholder={`예: ${THIS_YEAR - 3}`}
            keyboardType="number-pad"
            maxLength={4}
            error={yearInvalid ? `1990년부터 ${THIS_YEAR}년 사이로 적어 주세요` : null}
          />
          <TextField
            label="산책할 때 알아 두세요"
            optional
            value={notes}
            onChangeText={setNotes}
            placeholder="예: 길에 떨어진 음식을 주워 먹으려고 해요"
            multiline
            maxLength={500}
            help={`${notes.length}/500`}
          />
          {error ? (
            <AppText variant="detail" color="fgCritical">
              {error}
            </AppText>
          ) : null}
        </ScrollView>
        <BottomCTA line>{ready ? <Button label={`${name.trim()} 등록하기`} loading={saving} onPress={save} /> : <GuideButton label={guide} />}</BottomCTA>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  main: { paddingHorizontal: spacing.gutter, paddingTop: spacing.x2, paddingBottom: spacing.x8, gap: spacing.x6 },
  photo: { alignSelf: 'center', alignItems: 'center', paddingTop: spacing.x2 },
  photoLabel: { marginTop: spacing.x3 },
  field: { gap: spacing.x2 },
});
