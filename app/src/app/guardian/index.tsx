import { Image } from 'expo-image';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Planned } from '@/components/Planned';
import { useAuth } from '@/lib/auth';
import { sizeLabel, useMyDogs, type Dog } from '@/lib/dogs';
import { radius, size, spacing, useColors, type ColorName } from '@/theme';

/** 캔버스 1R의 산책 길이 문구 그대로 */
const LENGTHS: { min: 30 | 60 | 90; label: string; note: string }[] = [
  { min: 30, label: '30분', note: '짧게 동네 한 바퀴' },
  { min: 60, label: '60분', note: '공원까지 다녀오기' },
  { min: 90, label: '90분', note: '넉넉하게 오래' },
];

/** 캔버스 1R의 단계별 질문 */
const QUESTIONS = [
  { title: '누구를 산책시킬까요?', sub: '' },
  { title: '얼마나 걸을까요?', sub: '가격은 산책 길이에 따라 달라져요. 시터마다 가격은 시터를 고를 때 보여 드려요.' },
  { title: '언제 맡길까요?', sub: '' },
] as const;

type Step = 0 | 1 | 2;

/** 사진이 없을 때 강아지 자리에 쓰는 따뜻한 색 4가지(디자인 시스템 tint) */
const TINTS: [ColorName, ColorName][] = [
  ['bgTintSand', 'fgTintSand'],
  ['bgTintMoss', 'fgTintMoss'],
  ['bgTintSky', 'fgTintSky'],
  ['bgTintPeach', 'fgTintPeach'],
];

/** 캔버스 1R. 보호자 예약 홈: 한 번에 하나씩 묻고, 답은 위에 쌓여요. */
export default function GuardianBook() {
  const c = useColors();
  const { profile } = useAuth();
  const { dogs, loading, error, refresh } = useMyDogs();
  const [step, setStep] = useState<Step>(0);
  const [picked, setPicked] = useState<Record<string, boolean>>({});
  const [length, setLength] = useState<30 | 60 | 90 | null>(null);

  // 강아지를 등록하고 돌아오면 목록을 새로 불러요
  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh]),
  );

  const chosen = dogs.filter((d) => picked[d.id]);
  const names = chosen.map((d) => d.name).join(', ');

  const answered: { label: string; value: string; step: Step }[] = [];
  if (step > 0 && chosen.length) answered.push({ label: '강아지', value: names, step: 0 });
  if (step > 1 && length) answered.push({ label: '길이', value: `${length}분`, step: 1 });

  const q = QUESTIONS[step];

  return (
    <SafeAreaView edges={['top']} style={[styles.safe, { backgroundColor: c.bgLayerDefault }]}>
      <View style={styles.topnav}>
        <Image source={require('@/assets/images/splash-icon.png')} style={styles.logo} contentFit="contain" accessibilityLabel="모두돌봄" />
        <AppText variant="cardTitle">{profile?.neighborhood ?? '우리 동네'}</AppText>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {answered.length ? (
          <View style={[styles.done, { borderColor: c.strokeNeutralSubtle }]}>
            {answered.map((a, i) => (
              <Pressable
                key={a.label}
                accessibilityRole="button"
                accessibilityLabel={`${a.label} 바꾸기, 지금 ${a.value}`}
                onPress={() => setStep(a.step)}
                style={({ pressed }) => [
                  styles.doneRow,
                  i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: c.strokeNeutralSubtle },
                  pressed && { backgroundColor: c.bgNeutralWeak },
                ]}>
                <AppText variant="detail" color="fgNeutralSubtle" style={styles.doneLabel}>
                  {a.label}
                </AppText>
                <AppText variant="bodyStrong" style={styles.flex} numberOfLines={1}>
                  {a.value}
                </AppText>
                <AppText variant="detail" color="fgBrand">
                  바꾸기
                </AppText>
              </Pressable>
            ))}
          </View>
        ) : null}

        <AppText variant="screenTitle" accessibilityRole="header">
          {q.title}
        </AppText>
        {q.sub ? (
          <AppText variant="body" color="fgNeutralSubtle">
            {q.sub}
          </AppText>
        ) : null}

        {step === 0 ? (
          <View style={styles.section}>
            {loading && !dogs.length ? <ActivityIndicator color={c.fgBrand} /> : null}
            {error ? (
              <AppText variant="detail" color="fgCritical">
                {error}
              </AppText>
            ) : null}
            <View style={styles.dogs}>
              {dogs.map((d, i) => (
                <DogCard
                  key={d.id}
                  dog={d}
                  tint={TINTS[i % TINTS.length]}
                  on={!!picked[d.id]}
                  onPress={() => setPicked((p) => ({ ...p, [d.id]: !p[d.id] }))}
                />
              ))}
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push('/dog/new')}
                style={({ pressed }) => [
                  styles.dog,
                  styles.addDog,
                  { borderColor: c.strokeNeutralWeak, backgroundColor: pressed ? c.bgNeutralWeak : c.bgLayerDefault },
                ]}>
                <AppText variant="figure" color="fgBrand">
                  +
                </AppText>
                <AppText variant="bodyStrong">강아지 등록하기</AppText>
                <AppText variant="detail" color="fgNeutralSubtle" style={styles.center}>
                  이름과 크기면 돼요
                </AppText>
              </Pressable>
            </View>
            {chosen.length > 1 ? (
              <AppText variant="detail" color="fgNeutralMuted">
                두 마리를 같이 맡기면 한 마리 몫의 절반만 더 내요
              </AppText>
            ) : null}
            {dogs.length ? (
              <Button
                label={chosen.length ? `${names} 산책 맡기기` : '산책할 강아지를 골라 주세요'}
                disabled={!chosen.length}
                onPress={() => setStep(1)}
              />
            ) : null}
          </View>
        ) : null}

        {step === 1 ? (
          <View style={styles.section} accessibilityRole="radiogroup">
            {LENGTHS.map((l) => {
              const on = length === l.min;
              return (
                <Pressable
                  key={l.min}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: on }}
                  onPress={() => {
                    setLength(l.min);
                    setStep(2);
                  }}
                  style={({ pressed }) => [
                    styles.row,
                    {
                      borderColor: on ? c.strokeBrandSolid : c.strokeNeutralWeak,
                      backgroundColor: on ? c.bgBrandWeak : pressed ? c.bgNeutralWeak : c.bgLayerDefault,
                    },
                  ]}>
                  <AppText variant="price">{l.label}</AppText>
                  <AppText variant="body" color="fgNeutralSubtle" style={styles.flex}>
                    {l.note}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        ) : null}

        {step === 2 ? (
          <View style={styles.section}>
            <Planned
              canvas="1-1, 1-2, 1-3, 1-4, 2, 3-0, 3"
              items={['한 번 / 매주 반복, 달력에서 날짜 고르기', '시간(15분 단위)', '만나는 곳과 픽업 안내', '시터 고르고 한 번에 요청', '요청 현황']}
            />
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

type DogCardProps = { dog: Dog; tint: [ColorName, ColorName]; on: boolean; onPress: () => void };

/** 강아지 카드: 사진 자리(사진이 없으면 이름 첫 글자), 이름, 견종·크기 */
function DogCard({ dog, tint, on, onPress }: DogCardProps) {
  const c = useColors();
  const meta = [dog.breed, sizeLabel(dog.size)].filter(Boolean).join(', ');
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: on }}
      accessibilityLabel={`${dog.name}, ${meta}`}
      onPress={onPress}
      style={({ pressed }) => [styles.dog, { opacity: pressed ? 0.85 : 1 }]}>
      <View
        style={[
          styles.photo,
          { backgroundColor: c[tint[0]], borderColor: on ? c.strokeBrandSolid : 'transparent' },
        ]}>
        <AppText variant="figure" color={tint[1]}>
          {dog.name.slice(0, 1)}
        </AppText>
        <View
          style={[
            styles.tick,
            { backgroundColor: on ? c.bgBrandSolid : c.bgLayerDefault, borderColor: on ? c.bgBrandSolid : c.strokeNeutralWeak },
          ]}>
          {on ? (
            <AppText variant="tag" color="fgOnBrandSolid">
              ✓
            </AppText>
          ) : null}
        </View>
      </View>
      <AppText variant="bodyStrong">{dog.name}</AppText>
      {meta ? (
        <AppText variant="detail" color="fgNeutralSubtle">
          {meta}
        </AppText>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  center: { textAlign: 'center' },
  topnav: {
    height: size.topNavigation,
    paddingHorizontal: spacing.x4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.x2,
  },
  logo: { width: 30, height: 24 },
  scroll: { paddingHorizontal: spacing.x4, paddingTop: spacing.x3, paddingBottom: spacing.x14, gap: spacing.x2 },
  done: { borderWidth: StyleSheet.hairlineWidth, borderRadius: radius.r4, marginBottom: spacing.x4, overflow: 'hidden' },
  doneRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.x3, paddingHorizontal: spacing.x4, minHeight: 48 },
  doneLabel: { width: 48 },
  section: { marginTop: spacing.x5, gap: spacing.x3 },
  dogs: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.x3 },
  // 두 칸이 한 줄을 꽉 채우고, 혼자 남은 카드는 반 칸만 차지해요
  dog: { flexGrow: 1, flexBasis: '40%', maxWidth: '48.5%', gap: spacing.x1 },
  addDog: {
    aspectRatio: 1,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: radius.r4,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.x3,
  },
  photo: {
    aspectRatio: 1,
    borderRadius: radius.r4,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.x1,
  },
  tick: {
    position: 'absolute',
    top: spacing.x2,
    right: spacing.x2,
    width: 24,
    height: 24,
    borderRadius: radius.full,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.x4,
    minHeight: 64,
    paddingHorizontal: spacing.x4,
    borderWidth: 1,
    borderRadius: radius.r4,
  },
});
