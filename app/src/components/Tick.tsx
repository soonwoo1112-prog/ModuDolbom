import { StyleSheet, View } from 'react-native';

import { size, useColors } from '@/theme';

import { Icon } from './Icon';

type Props = {
  on: boolean;
  /** 사진 위에 놓일 때: 꺼짐은 어두운 반투명 + 흰 테두리, 켜짐은 흰 원 + 검은 체크 */
  onPhoto?: boolean;
};

/** 선택 표시 원(디자인 시스템 components.md Tick). 고름은 중립: 초록을 쓰지 않아요. */
export function Tick({ on, onPhoto = false }: Props) {
  const c = useColors();
  const style = onPhoto
    ? on
      ? { backgroundColor: '#FFFFFF' }
      : { backgroundColor: 'rgba(0,0,0,0.24)', borderWidth: 1.5, borderColor: '#FFFFFF' }
    : on
      ? { backgroundColor: c.bgNeutralSolid }
      : { borderWidth: 1.5, borderColor: c.strokeNeutralWeak };
  return (
    <View style={[styles.tick, style]} accessible={false}>
      {on ? <Icon name="check" size={14} strokeWidth={3} tint={onPhoto ? '#111111' : c.fgOnNeutralSolid} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  tick: { width: size.tick, height: size.tick, borderRadius: 9999, alignItems: 'center', justifyContent: 'center' },
});
