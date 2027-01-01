import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { TextField } from '@/components/TextField';
import { Tick } from '@/components/Tick';
import { addressLine, entryText, type Address } from '@/lib/addresses';
import { hapticSelect } from '@/lib/haptics';
import { radius, size, spacing, useColors } from '@/theme';

type Props = {
  addresses: Address[];
  loaded: boolean;
  error: string | null;
  onRetry: () => void;
  picked: Address | null;
  onPick: (a: Address) => void;
  onEdit: (a: Address) => void;
  onAdd: () => void;
  pickup: string;
  onPickup: (text: string) => void;
};

/** 캔버스 1-3. 어디서 만날까요? */
export function AddressStep({ addresses, loaded, error, onRetry, picked, onPick, onEdit, onAdd, pickup, onPickup }: Props) {
  const c = useColors();
  if (!loaded) {
    return error ? (
      <View style={styles.wrap}>
        <AppText variant="body" color="fgCritical">
          {error}
        </AppText>
        <Button variant="neutral" size="medium" label="다시 불러오기" onPress={onRetry} />
      </View>
    ) : (
      <View style={[styles.skeleton, { backgroundColor: c.bgNeutralWeak }]} />
    );
  }
  return (
    <View style={styles.wrap}>
      <View style={styles.list} accessibilityRole="radiogroup" accessibilityLabel="만나는 곳">
        {addresses.map((a) => {
          const on = a.id === picked?.id;
          return (
            <View key={a.id} style={[styles.card, { borderColor: on ? c.fgNeutral : c.strokeNeutralWeak, borderWidth: on ? 2 : 1, margin: on ? 0 : 1 }]}>
              <Pressable
                accessibilityRole="radio"
                accessibilityState={{ checked: on }}
                accessibilityLabel={`${a.label}, ${addressLine(a)}, ${entryText(a)}`}
                onPress={() => {
                  hapticSelect();
                  onPick(a);
                }}
                style={styles.pick}>
                <Tick on={on} />
                <View style={styles.text}>
                  <AppText variant="cardTitle">{a.label}</AppText>
                  <AppText variant="detail" color="fgNeutralMuted">
                    {addressLine(a)}
                  </AppText>
                  <AppText variant="detail" color="fgNeutralSubtle">
                    {entryText(a)}
                  </AppText>
                </View>
              </Pressable>
              <Pressable accessibilityRole="button" accessibilityLabel={`${a.label} 주소 수정`} onPress={() => onEdit(a)} style={styles.edit}>
                <AppText variant="buttonSmall" color="fgNeutralMuted">
                  수정
                </AppText>
              </Pressable>
            </View>
          );
        })}
        <Pressable
          accessibilityRole="button"
          onPress={onAdd}
          style={({ pressed }) => [styles.add, { borderColor: c.strokeNeutralWeak, backgroundColor: pressed ? c.bgNeutralWeak : c.bgLayerDefault }]}>
          <Icon name="plus" size={size.iconSmall} color="fgNeutralMuted" />
          <AppText variant="listTitle" color="fgNeutralMuted">
            새 주소 추가
          </AppText>
        </Pressable>
      </View>
      {picked ? (
        <TextField
          label={`${picked.label} 픽업 안내`}
          optional
          value={pickup}
          onChangeText={onPickup}
          placeholder="예: 목줄은 현관 앞 바구니에 있어요"
          multiline
          maxLength={300}
          help={`요청을 받은 시터에게 보여요. 공동현관 비밀번호는 적지 마세요 (${pickup.length}/300)`}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.x6, alignItems: 'stretch' },
  skeleton: { height: 104, borderRadius: radius.r4 },
  list: { gap: spacing.x2 },
  card: { flexDirection: 'row', alignItems: 'center', borderRadius: radius.r4 },
  pick: { flex: 1, flexDirection: 'row', gap: spacing.x3, paddingVertical: spacing.x4, paddingLeft: spacing.x4 },
  text: { flex: 1, gap: 2 },
  edit: { minWidth: 56, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  add: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.x2, minHeight: 56, margin: 1, borderRadius: radius.r4, borderWidth: 1 },
});
