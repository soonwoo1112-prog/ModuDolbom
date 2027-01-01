import { useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { BottomCTA } from '@/components/BottomCTA';
import { Button, GuideButton } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { Icon } from '@/components/Icon';
import { TextField } from '@/components/TextField';
import { TopNav } from '@/components/TopNav';
import { ADDRESS_LABELS, ENTRY_METHODS, type Address, type AddressDraft } from '@/lib/addresses';
import { isOpenDong, OPEN_DONGS, withTopic } from '@/lib/area';
import { parsePostcode } from '@/lib/postcode';
import { radius, size, spacing, useColors } from '@/theme';

import { PostcodeSearch } from './PostcodeSearch';

type Props = {
  /** 고칠 주소. 없으면 새 주소 */
  address: Address | null;
  onClose: () => void;
  /** 저장에 성공하면 true */
  onSave: (draft: AddressDraft) => Promise<boolean>;
};

const EMPTY: AddressDraft = {
  label: '집', road_address: '', detail: null, entry_method: 'code', entry_code: null, dong_code: null, dong_name: null, building_name: null, complex_id: null,
};

/** 캔버스 1-4. 새 주소, 주소 수정 */
export function AddressSheet({ address, onClose, onSave }: Props) {
  const c = useColors();
  const [draft, setDraft] = useState<AddressDraft>(() => {
    if (!address) return EMPTY;
    const { label, road_address, detail, entry_method, entry_code, dong_code, dong_name, building_name, complex_id } = address;
    return { label, road_address, detail, entry_method, entry_code, dong_code, dong_name, building_name, complex_id };
  });
  const [searching, setSearching] = useState(!address);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const set = (patch: Partial<AddressDraft>) => {
    setDraft((d) => ({ ...d, ...patch }));
    setError(null);
  };

  function picked(message: string) {
    if (message === 'error') return setSearchError('주소 검색을 열지 못했어요. 인터넷 연결을 확인해 주세요');
    const a = parsePostcode(message);
    if (!a) return;
    if (!isOpenDong(a.dongCode)) {
      return setSearchError(`${withTopic(a.dongName)} 아직 열리지 않았어요. ${OPEN_DONGS.map((d) => d.name).join(', ')} 주소를 골라 주세요`);
    }
    set({ road_address: a.road, dong_code: a.dongCode, dong_name: a.dongName, building_name: a.buildingName, complex_id: a.complexId });
    setSearchError(null);
    setSearching(false);
  }

  async function submit() {
    setSaving(true);
    const ok = await onSave({
      ...draft,
      detail: draft.detail?.trim() || null,
      entry_code: draft.entry_method === 'open' ? null : draft.entry_code?.trim() || null,
    });
    setSaving(false);
    if (!ok) setError('저장하지 못했어요. 잠시 뒤에 다시 시도해 주세요');
  }

  const needsCode = draft.entry_method === 'code' && !draft.entry_code?.trim();

  // 검색 화면에서 뒤로: 이미 고른 주소가 있으면 그 주소로, 없으면 닫기
  const back = searching && draft.road_address ? () => setSearching(false) : onClose;

  return (
    <Modal visible animationType="slide" presentationStyle="pageSheet" onRequestClose={back}>
      {/* 모달은 화면 밖에 따로 그려져서 안전 영역을 다시 재요 */}
      <SafeAreaProvider>
        <SafeAreaView edges={Platform.OS === 'ios' ? [] : ['top']} style={[styles.flex, { backgroundColor: c.bgLayerDefault }]}>
          <TopNav title={searching ? '주소 찾기' : address ? '주소 수정' : '새 주소'} onBack={back} backLabel={back === onClose ? '닫기' : '뒤로 가기'} />
          {searching ? (
            <>
              {searchError ? (
                <View style={[styles.notice, { backgroundColor: c.bgCriticalWeak }]} accessibilityLiveRegion="polite">
                  <AppText variant="body">{searchError}</AppText>
                </View>
              ) : null}
              <View style={styles.flex}>
                <PostcodeSearch onMessage={picked} />
              </View>
            </>
          ) : (
            <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}>
              <ScrollView contentContainerStyle={styles.main} keyboardShouldPersistTaps="handled">
                <View style={styles.field}>
                  <AppText variant="label" color="fgNeutralMuted">
                    주소
                  </AppText>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`주소 다시 찾기, 지금 ${draft.road_address}`}
                    onPress={() => setSearching(true)}
                    style={({ pressed }) => [styles.road, { backgroundColor: pressed ? c.bgNeutralWeakPressed : c.bgNeutralWeak }]}>
                    <Icon name="map-pin" size={size.iconSmall} color="fgNeutralSubtle" />
                    <View style={styles.flex}>
                      <AppText variant="body">{draft.road_address}</AppText>
                      {draft.building_name ? (
                        <AppText variant="detail" color="fgNeutralSubtle">
                          {draft.building_name}
                        </AppText>
                      ) : null}
                    </View>
                    <AppText variant="buttonSmall" color="fgNeutralMuted">
                      바꾸기
                    </AppText>
                  </Pressable>
                </View>
                <TextField label="상세 주소" optional value={draft.detail ?? ''} onChangeText={(v) => set({ detail: v })} placeholder="동과 호수" maxLength={50} />
                <View style={styles.field}>
                  <AppText variant="label" color="fgNeutralMuted">
                    이름
                  </AppText>
                  <View style={styles.chips} accessibilityRole="radiogroup" accessibilityLabel="주소 이름">
                    {ADDRESS_LABELS.map((l) => (
                      <Chip key={l} label={l} on={draft.label === l} onPress={() => set({ label: l })} />
                    ))}
                  </View>
                </View>
                <View style={styles.field}>
                  <AppText variant="label" color="fgNeutralMuted">
                    들어오는 방법
                  </AppText>
                  <View style={styles.chips} accessibilityRole="radiogroup" accessibilityLabel="들어오는 방법">
                    {ENTRY_METHODS.map((m) => (
                      <Chip key={m.id} label={m.label} on={draft.entry_method === m.id} onPress={() => set({ entry_method: m.id, entry_code: null })} />
                    ))}
                  </View>
                </View>
                {draft.entry_method !== 'open' ? (
                  <TextField
                    label={draft.entry_method === 'call' ? '호출할 호수' : '공동현관 비밀번호'}
                    optional={draft.entry_method === 'call'}
                    value={draft.entry_code ?? ''}
                    onChangeText={(v) => set({ entry_code: v })}
                    placeholder={draft.entry_method === 'call' ? '예: 1203' : '예: #1203*'}
                    autoCapitalize="none"
                    autoCorrect={false}
                    maxLength={30}
                    help="예약이 확정된 시터에게만, 산책 당일에 보여요"
                  />
                ) : null}
                {error ? (
                  <AppText variant="detail" color="fgCritical" accessibilityLiveRegion="polite">
                    {error}
                  </AppText>
                ) : null}
              </ScrollView>
              <BottomCTA line>
                {needsCode ? <GuideButton label="공동현관 비밀번호를 적어 주세요" /> : <Button label={address ? '저장하기' : '저장하고 이 주소 쓰기'} loading={saving} onPress={submit} />}
              </BottomCTA>
            </KeyboardAvoidingView>
          )}
        </SafeAreaView>
      </SafeAreaProvider>
    </Modal>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  main: { paddingHorizontal: spacing.gutter, paddingTop: spacing.x2, paddingBottom: spacing.x8, gap: spacing.x6 },
  field: { gap: spacing.x2 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.x2 },
  road: { flexDirection: 'row', alignItems: 'center', gap: spacing.x2, minHeight: size.inputLarge, borderRadius: radius.r4, paddingHorizontal: spacing.x4, paddingVertical: spacing.x3 },
  notice: { marginHorizontal: spacing.gutter, marginBottom: spacing.x3, borderRadius: radius.r4, padding: spacing.x4 },
});
