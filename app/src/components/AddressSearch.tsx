import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { isOpenDong, OPEN_DONGS, withTopic } from '@/lib/area';
import { parsePostcode, type PickedAddress } from '@/lib/postcode';
import { radius, spacing, useColors } from '@/theme';

import { AppText } from './AppText';
import { PostcodeSearch } from './booking/PostcodeSearch';

/** 주소를 찾아 골라요. 아직 열리지 않은 동네면 고르지 않고 알려 줘요. */
export function AddressSearch({ onPick }: { onPick: (address: PickedAddress) => void }) {
  const c = useColors();
  const [error, setError] = useState<string | null>(null);

  function picked(message: string) {
    if (message === 'error') return setError('주소 검색을 열지 못했어요. 인터넷 연결을 확인해 주세요');
    const a = parsePostcode(message);
    if (!a) return;
    if (!isOpenDong(a.dongCode)) {
      return setError(`${withTopic(a.dongName)} 아직 열리지 않았어요. ${OPEN_DONGS.map((d) => d.name).join(', ')} 주소를 골라 주세요`);
    }
    setError(null);
    onPick(a);
  }

  return (
    <View style={styles.flex}>
      {error ? (
        <View style={[styles.notice, { backgroundColor: c.bgCriticalWeak }]} accessibilityLiveRegion="polite">
          <AppText variant="body">{error}</AppText>
        </View>
      ) : null}
      <View style={styles.flex}>
        <PostcodeSearch onMessage={picked} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  notice: { marginHorizontal: spacing.gutter, marginBottom: spacing.x3, borderRadius: radius.r4, padding: spacing.x4 },
});
