import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { BottomCTA } from '@/components/BottomCTA';
import { Button, GuideButton } from '@/components/Button';
import { Checkbox } from '@/components/Checkbox';
import { Segmented } from '@/components/Choice';
import { Icon } from '@/components/Icon';
import { TextField } from '@/components/TextField';
import { TopNav } from '@/components/TopNav';
import { isOpenDong, normalizeContact, OPEN_DONGS, searchDongs, withTopic, type Dong } from '@/lib/area';
import { useAuth } from '@/lib/auth';
import { hapticSelect, hapticSuccess } from '@/lib/haptics';
import { useMyDong } from '@/lib/my-dong';
import { fetchWaitCount, joinWaitlist, type WaitRole } from '@/lib/waitlist';
import { radius, size, spacing, useColors } from '@/theme';

const OPEN_NAMES = OPEN_DONGS.map((d) => d.name).join(', ');

/**
 * 로그인 전 동네 확인(docs/research/reviews-2026-12.md 3-2절).
 * 열린 동네면 로그인으로, 아니면 대기 신청으로. 캔버스에 아직 없는 화면이라 디자인 시스템 부품으로 만들었어요.
 */
export default function Area() {
  const c = useColors();
  const { linkError } = useAuth();
  const { setDong } = useMyDong();
  const [query, setQuery] = useState('');
  const [waiting, setWaiting] = useState<Dong | null>(null);

  const typed = query.trim().length > 0;
  const results = typed ? searchDongs(query) : OPEN_DONGS;

  function pick(dong: Dong) {
    hapticSelect();
    // 열린 동네를 고르면 _layout이 로그인 화면으로 바꿔요
    if (isOpenDong(dong.code)) setDong(dong);
    else setWaiting(dong);
  }

  if (waiting) return <Waitlist key={waiting.code} dong={waiting} onBack={() => setWaiting(null)} />;

  return (
    <SafeAreaView edges={['top']} style={[styles.flex, { backgroundColor: c.bgLayerDefault }]}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={[styles.main, styles.first]} keyboardShouldPersistTaps="handled">
          <AppText variant="screenTitle" accessibilityRole="header">
            어느 동네에 사세요?
          </AppText>
          <AppText variant="body" color="fgNeutralSubtle" style={styles.sub}>
            지금은 {OPEN_NAMES}에서만 열려 있어요. 다른 동네는 열리면 알려 드릴게요
          </AppText>
          {linkError ? (
            // 동네를 고르기 전인 휴대폰에서 메일 링크를 열었을 때
            <AppText variant="detail" color="fgCritical" style={styles.sub} accessibilityLiveRegion="polite">
              {linkError}
            </AppText>
          ) : null}
          <View style={styles.section}>
            <TextField label="동네 이름" value={query} onChangeText={setQuery} placeholder="예: 반포동" autoCorrect={false} returnKeyType="search" />
          </View>
          <View style={styles.list}>
            {results.map((d) => (
              <DongRow key={d.code} dong={d} onPress={() => pick(d)} />
            ))}
            {typed && !results.length ? (
              <AppText variant="body" color="fgNeutralSubtle" style={styles.empty} accessibilityLiveRegion="polite">
                찾는 동네가 없어요. 서울의 동 이름으로 다시 찾아 주세요. 서울 밖은 아직 신청을 받지 않아요
              </AppText>
            ) : null}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function DongRow({ dong, onPress }: { dong: Dong; onPress: () => void }) {
  const c = useColors();
  const open = isOpenDong(dong.code);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${dong.gu} ${dong.name}${open ? ', 지금 열려 있어요' : ''}`}
      onPress={onPress}
      style={({ pressed }) => [styles.row, { backgroundColor: pressed ? c.bgNeutralWeak : 'transparent' }]}>
      <Icon name="map-pin" size={size.iconSmall} color="fgNeutralSubtle" />
      <AppText variant="listTitle">{dong.name}</AppText>
      <AppText variant="detail" color="fgNeutralSubtle" style={styles.flex}>
        {dong.gu}
      </AppText>
      {open ? (
        <AppText variant="detail" color="fgBrand">
          지금 열려 있어요
        </AppText>
      ) : null}
      <Icon name="chevron-right" size={size.iconSmall} color="fgNeutralSubtle" />
    </Pressable>
  );
}

/** 열리지 않은 동네의 대기 신청 */
function Waitlist({ dong, onBack }: { dong: Dong; onBack: () => void }) {
  const c = useColors();
  const [count, setCount] = useState<number | null>(null);
  const [role, setRole] = useState<WaitRole | null>(null);
  const [contact, setContact] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    // 신청한 뒤에 늦게 도착한 옛 숫자가 새 숫자를 덮지 않게, 비어 있을 때만 넣어요
    fetchWaitCount(dong.code).then((n) => alive && setCount((now) => now ?? n));
    return () => {
      alive = false;
    };
  }, [dong.code]);

  const clean = normalizeContact(contact);
  const ready = !!role && !!clean && agreed;
  const guide = !role ? '어떻게 함께할지 골라 주세요' : !clean ? '연락처를 적어 주세요' : '개인정보 수집에 동의해 주세요';

  async function submit() {
    if (!role || !clean || !agreed) return;
    setSending(true);
    setError(null);
    const n = await joinWaitlist(dong, role, clean);
    setSending(false);
    if (n === null) {
      setError('신청하지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요');
      return;
    }
    hapticSuccess();
    setCount(n);
    setDone(true);
  }

  if (done) {
    return (
      <SafeAreaView edges={['top']} style={[styles.flex, { backgroundColor: c.bgLayerDefault }]}>
        <View style={styles.done} accessibilityLiveRegion="polite">
          <View style={[styles.doneIcon, { backgroundColor: c.bgNeutralWeak }]}>
            <Icon name="bell" size={28} />
          </View>
          <AppText variant="screenTitle" accessibilityRole="header">
            신청했어요
          </AppText>
          <AppText variant="body" color="fgNeutralSubtle" style={styles.sub}>
            {dong.name}에서 시작하면 남겨 주신 연락처로 알려 드릴게요
          </AppText>
          {count ? <WaitCount dong={dong} count={count} /> : null}
        </View>
        <BottomCTA>
          <Button variant="neutral" label="다른 동네 찾아보기" onPress={onBack} />
        </BottomCTA>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top']} style={[styles.flex, { backgroundColor: c.bgLayerDefault }]}>
      <TopNav onBack={onBack} />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.main} keyboardShouldPersistTaps="handled">
          <AppText variant="screenTitle" accessibilityRole="header">
            {withTopic(dong.name)} 아직 준비하고 있어요
          </AppText>
          <AppText variant="body" color="fgNeutralSubtle" style={styles.sub}>
            신청이 많은 동네부터 열어요. 열리면 가장 먼저 알려 드릴게요
          </AppText>
          {count ? <WaitCount dong={dong} count={count} /> : null}

          <View style={[styles.section, styles.fields]}>
            <View style={styles.field}>
              <AppText variant="label" color="fgNeutralMuted">
                어떻게 함께할까요?
              </AppText>
              <Segmented
                label="어떻게 함께할까요?"
                items={[
                  { id: 'guardian', label: '맡길래요', note: '보호자' },
                  { id: 'sitter', label: '맡아 줄래요', note: '시터' },
                ]}
                value={role}
                onChange={(id) => setRole(id as WaitRole)}
              />
            </View>
            <TextField
              label="알림 받을 연락처"
              value={contact}
              onChangeText={(v) => {
                setContact(v);
                if (error) setError(null);
              }}
              placeholder="휴대폰 번호나 이메일"
              autoCapitalize="none"
              autoCorrect={false}
              maxLength={254}
              help="동네가 열렸다는 소식에만 써요"
              error={error}
            />
            {/* 초안이에요. 보관 기간과 문구는 출시 전에 법무 검토를 받아요. */}
            <Checkbox on={agreed} onChange={setAgreed} label="개인정보 수집에 동의해요, 필수">
              <AppText variant="body">개인정보 수집에 동의해요 (필수)</AppText>
              <AppText variant="detail" color="fgNeutralSubtle">
                받는 것: 동네, 역할, 연락처{'\n'}쓰는 곳: 동네가 열렸을 때 알림{'\n'}보관: 알려 드릴 때까지, 길어도 1년{'\n'}동의하지 않아도 되지만, 그러면 알림을 보내 드릴 수 없어요
              </AppText>
            </Checkbox>
          </View>
        </ScrollView>
        <BottomCTA>{ready ? <Button label="대기 신청하기" loading={sending} onPress={submit} /> : <GuideButton label={guide} />}</BottomCTA>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function WaitCount({ dong, count }: { dong: Dong; count: number }) {
  const c = useColors();
  return (
    <View style={[styles.count, { backgroundColor: c.bgLayerBasement }]}>
      <AppText variant="body">
        {dong.name}에 신청한 이웃 <AppText variant="bodyStrong">{count}명</AppText>
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  main: { paddingHorizontal: spacing.gutter, paddingTop: spacing.x3, paddingBottom: spacing.x8 },
  first: { paddingTop: spacing.x14 },
  sub: { marginTop: spacing.stackTitle },
  section: { marginTop: spacing.stackSection },
  fields: { gap: spacing.x6 },
  field: { gap: spacing.x2 },
  // 누른 바탕이 글자보다 넓게 보이도록 좌우로 내보내요
  list: { marginTop: spacing.x3, marginHorizontal: -spacing.x3 },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.x2, minHeight: 56, paddingHorizontal: spacing.x3, borderRadius: radius.r3 },
  empty: { paddingHorizontal: spacing.x3, paddingTop: spacing.x3 },
  count: { marginTop: spacing.x5, borderRadius: radius.r4, paddingHorizontal: spacing.x5, paddingVertical: spacing.x4 },
  done: { flex: 1, justifyContent: 'center', paddingHorizontal: spacing.gutter },
  doneIcon: { width: 64, height: 64, borderRadius: 9999, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.x6 },
});
