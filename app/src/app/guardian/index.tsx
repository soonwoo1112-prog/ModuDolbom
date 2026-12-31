import { Image } from 'expo-image';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { BottomCTA } from '@/components/BottomCTA';
import { Button, GuideButton } from '@/components/Button';
import { ChoiceStack, OptionRow } from '@/components/Choice';
import { DogPhoto } from '@/components/DogPhoto';
import { Icon } from '@/components/Icon';
import { Planned } from '@/components/Planned';
import { PressableScale } from '@/components/PressableScale';
import { Tick } from '@/components/Tick';
import { useAuth } from '@/lib/auth';
import { sizeLabel, useMyDogs, type Dog } from '@/lib/dogs';
import { hapticSelect } from '@/lib/haptics';
import { radius, size, spacing, useColors } from '@/theme';

/** 캔버스 1R의 산책 길이 문구 그대로 */
const LENGTHS: { min: 30 | 60 | 90; label: string; note: string }[] = [
  { min: 30, label: '30분', note: '짧게 동네 한 바퀴' },
  { min: 60, label: '60분', note: '공원까지 다녀오기' },
  { min: 90, label: '90분', note: '넉넉하게 오래' },
];

/** 캔버스 1R의 단계별 질문 */
const QUESTIONS = [
  { title: '누구를 산책시킬까요?', sub: '' },
  { title: '얼마나 걸을까요?', sub: '길이에 따라 가격이 달라져요. 시터마다 가격은 시터를 고를 때 보여 드려요' },
  { title: '언제 맡길까요?', sub: '' },
] as const;

type Step = 0 | 1 | 2;


/** 이름 뒤 와/과: 받침이 있으면 "과" */
function withJosa(names: string[]) {
  const last = names[names.length - 1] ?? '';
  const code = last.charCodeAt(last.length - 1) - 0xac00;
  return names.join(', ') + (code >= 0 && code <= 11171 && code % 28 ? '과' : '와');
}

/** 캔버스 R-3, R-3a. 보호자 예약 홈: 한 번에 하나씩 묻고, 고른 답은 위에 쌓여요. */
export default function GuardianBook() {
  const c = useColors();
  const { profile } = useAuth();
  const { dogs, loading, error, refresh } = useMyDogs();
  const [step, setStep] = useState<Step>(0);
  const [picked, setPicked] = useState<Record<string, boolean>>({});
  const [length, setLength] = useState<30 | 60 | 90 | null>(null);
  const advance = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 강아지를 등록하고 돌아오면 목록을 새로 불러요
  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh]),
  );
  useEffect(() => () => {
    if (advance.current) clearTimeout(advance.current);
  }, []);

  const chosen = dogs.filter((d) => picked[d.id]);
  const names = chosen.map((d) => d.name);

  const answered: { label: string; value: string; step: Step }[] = [];
  if (step > 0 && chosen.length) answered.push({ label: '강아지', value: names.join(', '), step: 0 });
  if (step > 1 && length) answered.push({ label: '길이', value: `${length}분`, step: 1 });

  const q = QUESTIONS[step];

  return (
    <SafeAreaView edges={['top']} style={[styles.safe, { backgroundColor: c.bgLayerDefault }]}>
      <View style={styles.topnav}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`동네 바꾸기, 지금 ${profile?.neighborhood ?? '우리 동네'}`}
          onPress={() => Alert.alert('동네 바꾸기는 곧 열려요')}
          style={styles.place}>
          <Image source={require('@/assets/images/splash-icon.png')} style={styles.logo} contentFit="contain" accessible={false} />
          <AppText variant="cardTitle">{profile?.neighborhood ?? '우리 동네'}</AppText>
          <Icon name="chevron-down" size={size.iconSmall} color="fgNeutralSubtle" />
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="알림" onPress={() => Alert.alert('알림은 곧 열려요')} style={styles.iconBtn}>
          <Icon name="bell" />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {answered.length ? (
          <View style={[styles.answers, { backgroundColor: c.bgLayerBasement }]} accessibilityLabel="고른 답">
            {answered.map((a) => (
              <Pressable
                key={a.label}
                accessibilityRole="button"
                accessibilityLabel={`${a.label} 바꾸기, 지금 ${a.value}`}
                onPress={() => setStep(a.step)}
                style={({ pressed }) => [styles.answer, pressed && { backgroundColor: c.bgNeutralWeak }]}>
                <AppText variant="detail" color="fgNeutralSubtle" style={styles.answerLabel}>
                  {a.label}
                </AppText>
                <AppText variant="listTitle" style={styles.flex} numberOfLines={1}>
                  {a.value}
                </AppText>
                <AppText variant="buttonSmall" color="fgNeutralMuted">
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
          <AppText variant="body" color="fgNeutralSubtle" style={styles.sub}>
            {q.sub}
          </AppText>
        ) : null}

        {step === 0 ? (
          <View style={styles.sectionDogs}>
            {error ? (
              <AppText variant="detail" color="fgCritical">
                {error}
              </AppText>
            ) : null}
            <View style={styles.dogs} accessibilityLabel="산책할 강아지">
              {loading && !dogs.length
                ? [0, 1].map((i) => <View key={i} style={[styles.dog, styles.skeleton, { backgroundColor: c.bgNeutralWeak }]} />)
                : dogs.map((d) => (
                    <DogTile key={d.id} dog={d} on={!!picked[d.id]} onPress={() => setPicked((p) => ({ ...p, [d.id]: !p[d.id] }))} />
                  ))}
              <AddDogTile />
            </View>
            {chosen.length > 1 ? (
              <AppText variant="detail" color="fgNeutralMuted" style={styles.hint}>
                두 마리를 같이 맡기면 한 마리 몫의 절반만 더 내요
              </AppText>
            ) : null}
            <PressableScale
              accessibilityRole="button"
              accessibilityLabel="직접 산책 나가기, 내가 걸은 길도 기록으로 남겨요"
              scale={0.98}
              onPress={() => Alert.alert('직접 산책은 곧 열려요')}
              style={(pressed) => [styles.self, { backgroundColor: pressed ? c.bgNeutralWeak : c.bgLayerBasement }]}>
              <View style={[styles.selfIcon, { backgroundColor: c.bgNeutralWeak }]}>
                <Icon name="footprints" size={size.iconSmall} />
              </View>
              <View style={styles.flex}>
                <AppText variant="listTitle">직접 산책 나가기</AppText>
                <AppText variant="detail" color="fgNeutralSubtle">
                  내가 걸은 길도 기록으로 남겨요
                </AppText>
              </View>
              <Icon name="chevron-right" size={size.iconSmall} color="fgNeutralSubtle" />
            </PressableScale>
          </View>
        ) : null}

        {step === 1 ? (
          <View style={styles.section}>
            <ChoiceStack label="산책 길이" gap={spacing.x2}>
              {LENGTHS.map((l) => (
                <OptionRow
                  key={l.min}
                  value={l.label}
                  note={l.note}
                  on={length === l.min}
                  onPress={() => {
                    setLength(l.min);
                    // 고른 표시를 180ms 보여 준 뒤 다음 질문으로(디자인 시스템 motion.durationSelect)
                    if (advance.current) clearTimeout(advance.current);
                    advance.current = setTimeout(() => setStep(2), 180);
                  }}
                />
              ))}
            </ChoiceStack>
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

      {step === 0 && dogs.length ? (
        <BottomCTA insetBottom={false}>
          {chosen.length ? <Button label={`${withJosa(names)} 산책 맡기기`} onPress={() => setStep(1)} /> : <GuideButton label="산책할 강아지를 골라 주세요" />}
        </BottomCTA>
      ) : null}
    </SafeAreaView>
  );
}

type DogTileProps = { dog: Dog; on: boolean; onPress: () => void };

/** 강아지 고르기 타일(components.md DogTile). 사진이 없으면 강아지 얼굴 선 그림 + 그 강아지 색. */
function DogTile({ dog, on, onPress }: DogTileProps) {
  const c = useColors();
  const meta = [dog.breed, sizeLabel(dog.size)].filter(Boolean).join(', ');
  return (
    <PressableScale
      accessibilityRole="checkbox"
      accessibilityState={{ checked: on }}
      accessibilityLabel={meta ? `${dog.name}, ${meta}${dog.photo_path ? '' : ', 사진 없음'}` : dog.name}
      onPress={() => {
        hapticSelect();
        onPress();
      }}
      outerStyle={styles.dog}>
      <View style={[styles.ring, { borderColor: on ? c.fgNeutral : 'transparent' }]}>
        <DogPhoto id={dog.id} source={null} mine />
        <View style={styles.tick}>
          <Tick on={on} onPhoto />
        </View>
      </View>
      <AppText variant="listTitle" style={styles.dogName} numberOfLines={1}>
        {dog.name}
      </AppText>
      {meta ? (
        <AppText variant="detail" color="fgNeutralSubtle" numberOfLines={1}>
          {meta}
        </AppText>
      ) : null}
    </PressableScale>
  );
}

/** 마지막 칸: 강아지 등록하기. 강아지 타일과 높이가 같아요(점선 쓰지 않음). */
function AddDogTile() {
  const c = useColors();
  return (
    <PressableScale accessibilityRole="button" accessibilityLabel="강아지 등록하기, 이름과 크기면 돼요" onPress={() => router.push('/dog/new')} outerStyle={styles.dog}>
      {(pressed) => (
        <>
          <View style={[styles.ring, { borderColor: 'transparent' }]}>
            <View style={[styles.add, { backgroundColor: pressed ? c.bgNeutralWeakPressed : c.bgNeutralWeak }]}>
              <View style={[styles.addIcon, { backgroundColor: c.bgLayerDefault }]}>
                <Icon name="plus" />
              </View>
            </View>
          </View>
          <AppText variant="listTitle" style={styles.dogName}>
            강아지 등록하기
          </AppText>
          <AppText variant="detail" color="fgNeutralSubtle">
            이름과 크기면 돼요
          </AppText>
        </>
      )}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  topnav: {
    height: size.topNavigation,
    paddingLeft: spacing.gutter,
    paddingRight: spacing.x1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  place: { flexDirection: 'row', alignItems: 'center', gap: spacing.x1, minHeight: 44 },
  logo: { width: 30, height: 22, marginRight: spacing.x1 },
  iconBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  scroll: { paddingHorizontal: spacing.gutter, paddingTop: spacing.x3, paddingBottom: spacing.x10 },
  sub: { marginTop: spacing.stackTitle },
  section: { marginTop: spacing.stackSection },
  sectionDogs: { marginTop: spacing.x6 },
  answers: { borderRadius: radius.r4, paddingVertical: spacing.x1, marginBottom: spacing.x6, overflow: 'hidden' },
  answer: { flexDirection: 'row', alignItems: 'center', gap: spacing.x3, height: 48, paddingHorizontal: spacing.x4 },
  answerLabel: { width: 48 },
  dogs: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.x3 },
  // 두 칸이 한 줄을 채우고, 혼자 남은 칸은 반 칸이에요
  dog: { width: '48%', flexGrow: 1, maxWidth: '50%' },
  skeleton: { aspectRatio: 1, borderRadius: radius.r4 },
  // 고르면 사진 바깥 3px 띄워 2px 테두리(사진은 줄지 않아요)
  ring: { margin: -5, padding: 3, borderWidth: 2, borderRadius: radius.r4 + 5 },
  tick: { position: 'absolute', top: 15, right: 15 },
  dogName: { marginTop: spacing.x3 },
  add: { width: '100%', aspectRatio: 1, borderRadius: radius.r4, alignItems: 'center', justifyContent: 'center' },
  addIcon: { width: 48, height: 48, borderRadius: 9999, alignItems: 'center', justifyContent: 'center' },
  hint: { marginTop: spacing.x3 },
  self: { flexDirection: 'row', alignItems: 'center', gap: spacing.x3, marginTop: spacing.x8, paddingVertical: spacing.x4, paddingHorizontal: spacing.x5, borderRadius: radius.r4 },
  selfIcon: { width: 40, height: 40, borderRadius: 9999, alignItems: 'center', justifyContent: 'center' },
});
