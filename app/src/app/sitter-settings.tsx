import { router, usePreventRemove } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { AddressSearch } from '@/components/AddressSearch';
import { AppText } from '@/components/AppText';
import { BottomCTA } from '@/components/BottomCTA';
import { Button, GuideButton } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { Icon } from '@/components/Icon';
import { SettingBlock, SettingGroup, StepperRow, SwitchRow } from '@/components/SettingRows';
import { TextField } from '@/components/TextField';
import { TopNav } from '@/components/TopNav';
import { WeekdayPicker } from '@/components/WeekdayPicker';
import { DOG_SIZES } from '@/lib/dogs';
import { hapticSuccess } from '@/lib/haptics';
import { WEEK_NAMES } from '@/lib/schedule';
import { saveSitterSettings, useMySitter } from '@/lib/sitter';
import {
  changeBasePrice, changeDayHours, hoursText, minutesText, missing, OPEN_RANGE, payout, PRICE, toggleWeekday, won, workDays, type Range, type SitterSettings,
} from '@/lib/sitter-settings';
import { radius, size, spacing, useColors } from '@/theme';

const DEADLINES = [
  { days: 0, label: '당일' },
  { days: 1, label: '하루 전' },
  { days: 2, label: '2일 전' },
  { days: 3, label: '3일 전' },
];
const FREE_CANCEL = [
  { days: 1, label: '하루 전' },
  { days: 2, label: '2일 전' },
  { days: 3, label: '3일 전' },
  { days: 7, label: '7일 전' },
];

/** 캔버스 15-1. 서비스 설정 */
export default function SitterSettingsScreen() {
  const c = useColors();
  const { settings: saved, error: loadError, refresh } = useMySitter();
  const [draft, setDraft] = useState<SitterSettings | null>(null);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // 불러온 값에서 시작하고, 고치기 시작하면 draft를 써요
  const s = draft ?? saved;

  return (
    <SafeAreaView edges={['top']} style={[styles.flex, { backgroundColor: c.bgLayerDefault }]}>
      <TopNav title="서비스 설정" />
      {s ? (
        <Form s={s} dirty={draft !== null} onChange={setDraft} onSaved={() => setDraft(null)} />
      ) : (
        <View style={styles.center}>
          {loadError ? (
            <>
              <AppText variant="body" color="fgCritical">
                {loadError}
              </AppText>
              <Button variant="neutral" size="medium" label="다시 불러오기" onPress={refresh} />
            </>
          ) : (
            <ActivityIndicator color={c.fgNeutralSubtle} />
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

type FormProps = { s: SitterSettings; dirty: boolean; onChange: (next: SitterSettings) => void; onSaved: () => void };

function Form({ s, dirty, onChange, onSaved }: FormProps) {
  const c = useColors();
  const [searching, setSearching] = useState(false);
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const days = workDays(s);
  const first = s.hours[days[0]];
  const [perDay, setPerDay] = useState(() => days.some((d) => String(s.hours[d]) !== String(first)));
  const [editDay, setEditDay] = useState<number | null>(null);
  const day = editDay !== null && s.hours[editDay] ? editDay : days[0];
  const range = s.hours[day];

  const set = (patch: Partial<SitterSettings>) => {
    onChange({ ...s, ...patch });
    setError(null);
  };

  function setHours(next: Range) {
    set({ hours: perDay ? { ...s.hours, [day]: next } : Object.fromEntries(days.map((d) => [d, next])) });
  }
  /** 더 움직일 수 없으면 undefined(버튼이 잠겨요) */
  function shift(side: 'start' | 'end', by: number) {
    if (!range) return undefined;
    const next = changeDayHours(range, side, by);
    return String(next) === String(range) ? undefined : () => setHours(next);
  }

  // 저장하지 않고 나가려 하면 한 번 물어봐요
  usePreventRemove(dirty && !done, () => {
    Alert.alert('저장하지 않고 나갈까요?', '바꾼 내용이 사라져요.', [
      { text: '계속 고치기', style: 'cancel' },
      { text: '나가기', style: 'destructive', onPress: () => setDone(true) },
    ]);
  });
  useEffect(() => {
    if (done) router.back();
  }, [done]);

  async function save() {
    setSaving(true);
    const ok = await saveSitterSettings(s);
    setSaving(false);
    if (!ok) {
      setError('저장하지 못했어요. 잠시 뒤에 다시 시도해 주세요');
      return;
    }
    hapticSuccess();
    onSaved();
    setDone(true);
  }

  const guide = missing(s);
  const price = (key: 'price_60' | 'price_90') => ({
    text: won(s[key]),
    onDown: s[key] > s.price_30 ? () => set({ [key]: s[key] - 500 }) : undefined,
    onUp: s[key] < PRICE.max * 3 ? () => set({ [key]: s[key] + 500 }) : undefined,
  });

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.main} keyboardShouldPersistTaps="handled">
        <SettingGroup title="소개">
          <TextField
            label="한 줄 소개"
            optional
            value={s.intro_line}
            onChangeText={(intro_line) => set({ intro_line })}
            placeholder="예: 점심시간마다 천천히 걸어요"
            maxLength={40}
            help={`시터 목록에서 이름 아래에 보여요 (${s.intro_line.length}/40)`}
          />
        </SettingGroup>

        <SettingGroup title="가격">
          <StepperRow
            title="30분 산책"
            note="내가 정하는 기본 가격이에요"
            text={won(s.price_30)}
            onDown={s.price_30 > PRICE.min ? () => onChange(changeBasePrice(s, s.price_30 - PRICE.step)) : undefined}
            onUp={s.price_30 < PRICE.max ? () => onChange(changeBasePrice(s, s.price_30 + PRICE.step)) : undefined}
          />
          <StepperRow title="60분 산책" note="30분 가격의 1.7배를 제안해요" {...price('price_60')} />
          <StepperRow title="90분 산책" note="30분 가격의 2.4배를 제안해요" {...price('price_90')} />
          <View style={[styles.box, { backgroundColor: c.bgLayerBasement }]}>
            <View style={styles.tableRow}>
              <AppText variant="detail" color="fgNeutralSubtle" style={styles.cell}>
                산책 길이
              </AppText>
              <AppText variant="detail" color="fgNeutralSubtle" style={[styles.cell, styles.right]}>
                보호자에게 보여요
              </AppText>
              <AppText variant="detail" color="fgNeutralSubtle" style={[styles.cell, styles.right]}>
                내가 받아요
              </AppText>
            </View>
            {([30, 60, 90] as const).map((min) => {
              const p = payout(s[`price_${min}`]);
              return (
                <View key={min} style={styles.tableRow} accessible accessibilityLabel={`${min}분, 보호자에게 ${won(p.guardianPays)}, 내가 받는 금액 ${won(p.sitterGets)}`}>
                  <AppText variant="body" style={styles.cell}>
                    {min}분
                  </AppText>
                  <AppText variant="body" style={[styles.cell, styles.right]}>
                    {won(p.guardianPays)}
                  </AppText>
                  <AppText variant="bodyStrong" style={[styles.cell, styles.right]}>
                    {won(p.sitterGets)}
                  </AppText>
                </View>
              );
            })}
            <AppText variant="detail" color="fgNeutralSubtle">
              베타 동안 수수료는 0%예요
            </AppText>
          </View>
        </SettingGroup>

        <SettingGroup title="가능한 시간">
          <SettingBlock title="일하는 요일">
            <WeekdayPicker label="일하는 요일" value={days} onToggle={(d) => onChange(toggleWeekday(s, d))} />
          </SettingBlock>
          {range ? (
            <>
              <SwitchRow
                title="요일마다 다른 시간"
                note="끄면 모든 요일에 같은 시간대를 써요"
                value={perDay}
                onChange={(on) => {
                  setPerDay(on);
                  if (!on) set({ hours: Object.fromEntries(days.map((d) => [d, range])) });
                }}
              />
              <SettingBlock title={perDay ? `${WEEK_NAMES[day]}요일 시간대` : '모든 요일 시간대'} note={hoursText(range)}>
                {perDay ? (
                  <View style={styles.dayRow} accessibilityRole="radiogroup" accessibilityLabel="시간을 바꿀 요일">
                    {days.map((d) => (
                      <Chip key={d} compact label={WEEK_NAMES[d]} on={d === day} onPress={() => setEditDay(d)} />
                    ))}
                  </View>
                ) : null}
                <View style={[styles.track, { backgroundColor: c.bgNeutralWeakPressed }]} accessible={false}>
                  <View
                    style={[
                      styles.fill,
                      { backgroundColor: c.fgNeutral, left: `${((range[0] - OPEN_RANGE[0]) / 960) * 100}%`, width: `${((range[1] - range[0]) / 960) * 100}%` },
                    ]}
                  />
                </View>
                <StepperRow title="시작" text={minutesText(range[0])} onDown={shift('start', -30)} onUp={shift('start', 30)} />
                <StepperRow title="끝" text={minutesText(range[1])} onDown={shift('end', -30)} onUp={shift('end', 30)} />
              </SettingBlock>
            </>
          ) : null}
          <StepperRow
            title="하루 최대 산책"
            note="넘으면 그날은 검색에 안 보여요"
            text={`${s.max_walks_per_day}번`}
            onDown={s.max_walks_per_day > 1 ? () => set({ max_walks_per_day: s.max_walks_per_day - 1 }) : undefined}
            onUp={s.max_walks_per_day < 8 ? () => set({ max_walks_per_day: s.max_walks_per_day + 1 }) : undefined}
          />
        </SettingGroup>

        <SettingGroup title="받는 강아지">
          <SettingBlock title="크기" note="여러 개를 고를 수 있어요">
            <View style={styles.chips}>
              {DOG_SIZES.map((d) => {
                const on = s.accepts_sizes.includes(d.id);
                return (
                  <Chip
                    key={d.id}
                    multi
                    label={`${d.label} ${d.note}`}
                    on={on}
                    onPress={() => set({ accepts_sizes: on ? s.accepts_sizes.filter((x) => x !== d.id) : [...s.accepts_sizes, d.id] })}
                  />
                );
              })}
            </View>
          </SettingBlock>
          <SwitchRow title="한 집 강아지 두 마리 함께" note="한 마리 더 맡으면 가격의 절반을 더 받아요" value={s.accepts_two} onChange={(accepts_two) => set({ accepts_two })} />
          <SwitchRow title="반복 예약 받기" note="매주 같은 요일 산책 요청을 받아요" value={s.accepts_repeat} onChange={(accepts_repeat) => set({ accepts_repeat })} />
        </SettingGroup>

        <SettingGroup title="사는 곳">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={s.home ? `사는 곳 바꾸기, 지금 ${s.home.road_address}` : '사는 곳 찾기'}
            onPress={() => setSearching(true)}
            style={({ pressed }) => [styles.home, { backgroundColor: pressed ? c.bgNeutralWeakPressed : c.bgNeutralWeak }]}>
            <Icon name="map-pin" size={size.iconSmall} color="fgNeutralSubtle" />
            <View style={styles.flex}>
              <AppText variant="body" color={s.home ? 'fgNeutral' : 'fgPlaceholder'}>
                {s.home ? s.home.road_address : '주소 찾기'}
              </AppText>
              {s.home?.building_name ? (
                <AppText variant="detail" color="fgNeutralSubtle">
                  {s.home.building_name}
                </AppText>
              ) : null}
            </View>
            {s.home ? (
              <AppText variant="buttonSmall" color="fgNeutralMuted">
                바꾸기
              </AppText>
            ) : null}
          </Pressable>
          <AppText variant="detail" color="fgNeutralSubtle">
            주소는 다른 사람에게 보이지 않아요. 같은 동네 보호자를 찾을 때만 써요
          </AppText>
          {s.home?.complex_id ? (
            <SwitchRow
              title="같은 아파트 표시하기"
              note="같은 아파트 보호자에게만 '같은 아파트'로 보여요. 운영팀이 확인한 뒤부터 나와요"
              value={s.home.show_same_complex}
              onChange={(show_same_complex) => s.home && set({ home: { ...s.home, show_same_complex } })}
            />
          ) : null}
        </SettingGroup>

        <SettingGroup title="예약과 취소">
          <SettingBlock title="산책 며칠 전까지 예약받을까요" note="이보다 늦은 요청은 받지 않아요">
            <View style={styles.chips} accessibilityRole="radiogroup" accessibilityLabel="예약 마감">
              {DEADLINES.map((d) => (
                <Chip key={d.days} label={d.label} on={s.booking_deadline_days === d.days} onPress={() => set({ booking_deadline_days: d.days })} />
              ))}
            </View>
          </SettingBlock>
          <SettingBlock title="며칠 전까지 무료로 취소할 수 있게 할까요" note="그 뒤에는 산책 24시간 전까지 30%, 24시간 안에는 50%, 산책 시작 뒤에는 100%를 받아요">
            <View style={styles.chips} accessibilityRole="radiogroup" accessibilityLabel="무료 취소 기한">
              {FREE_CANCEL.map((d) => (
                <Chip key={d.days} label={d.label} on={s.free_cancel_days === d.days} onPress={() => set({ free_cancel_days: d.days })} />
              ))}
            </View>
          </SettingBlock>
          <SwitchRow title="보호자 검색에 보이기" note="쉬고 싶을 때 꺼 두세요. 이미 받은 예약은 그대로예요" value={s.is_visible} onChange={(is_visible) => set({ is_visible })} />
        </SettingGroup>
      </ScrollView>

      <BottomCTA line>
        {error ? (
          <AppText variant="detail" color="fgCritical" accessibilityLiveRegion="polite">
            {error}
          </AppText>
        ) : null}
        {guide ? <GuideButton label={guide} /> : <Button label="저장하기" loading={saving} onPress={save} />}
      </BottomCTA>

      <Modal visible={searching} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setSearching(false)}>
        <SafeAreaProvider>
          <SafeAreaView edges={Platform.OS === 'ios' ? [] : ['top']} style={[styles.flex, { backgroundColor: c.bgLayerDefault }]}>
            <TopNav title="사는 곳 찾기" backLabel="닫기" onBack={() => setSearching(false)} />
            <AddressSearch
              onPick={(a) => {
                set({
                  home: {
                    road_address: a.road, dong_code: a.dongCode, dong_name: a.dongName, complex_id: a.complexId, building_name: a.buildingName,
                    show_same_complex: a.complexId ? (s.home?.show_same_complex ?? false) : false,
                  },
                });
                setSearching(false);
              }}
            />
          </SafeAreaView>
        </SafeAreaProvider>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.x3 },
  main: { paddingHorizontal: spacing.gutter, paddingTop: spacing.x4, paddingBottom: spacing.x10, gap: spacing.x10 },
  box: { borderRadius: radius.r4, padding: spacing.x4, gap: spacing.x2 },
  tableRow: { flexDirection: 'row', alignItems: 'center' },
  cell: { flex: 1, fontVariant: ['tabular-nums'] },
  right: { textAlign: 'right' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.x1 + 2 },
  dayRow: { flexDirection: 'row', gap: spacing.x1 },
  track: { height: 8, borderRadius: 9999, overflow: 'hidden' },
  fill: { position: 'absolute', top: 0, bottom: 0, borderRadius: 9999 },
  home: { flexDirection: 'row', alignItems: 'center', gap: spacing.x2, minHeight: size.inputLarge, borderRadius: radius.r4, paddingHorizontal: spacing.x4, paddingVertical: spacing.x3 },
});
