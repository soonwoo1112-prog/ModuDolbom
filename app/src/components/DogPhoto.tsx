import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { radius, useColors, type ColorName } from '@/theme';

import { Icon } from './Icon';

const TINTS = ['Sand', 'Moss', 'Sky', 'Peach'] as const;

/**
 * 강아지 색(디자인 시스템 2026-12-30 결정). id의 글자 코드 합을 4로 나눈 나머지로 정해서
 * 목록 순서가 바뀌어도 같은 강아지는 늘 같은 색이에요.
 */
export function dogTint(id: string): { bg: ColorName; fg: ColorName } {
  let n = 0;
  for (let i = 0; i < id.length; i++) n += id.charCodeAt(i);
  const t = TINTS[n % 4];
  return { bg: `bgTint${t}` as ColorName, fg: `fgTint${t}` as ColorName };
}

type Props = {
  id: string;
  /** 사진. 없으면 강아지 얼굴 선 그림 + 강아지 색 */
  source?: number | string | { uri: string } | null;
  /** 가로 크기. 없으면 부모 폭을 꽉 채워요(1:1) */
  size?: number;
  /** 내 강아지면 오른쪽 아래 카메라 배지 */
  mine?: boolean;
  round?: boolean;
};

/** 강아지 사진 자리(components.md DogPhoto). 이름 첫 글자는 쓰지 않아요. */
export function DogPhoto({ id, source, size, mine = false, round = false }: Props) {
  const c = useColors();
  const tint = dogTint(id);
  const r = round ? 9999 : size && size <= 48 ? radius.r3 : radius.r4;
  const box = size ? { width: size, height: size } : { width: '100%' as const, aspectRatio: 1 };
  const icon = size ? Math.round(size * (size <= 48 ? 0.5 : 0.4)) : 64;
  return (
    <View style={[box, { borderRadius: r }]}>
      {source ? (
        <Image source={source} style={[StyleSheet.absoluteFill, { borderRadius: r, backgroundColor: c.bgNeutralWeak }]} contentFit="cover" accessible={false} />
      ) : (
        <View style={[StyleSheet.absoluteFill, styles.center, { borderRadius: r, backgroundColor: c[tint.bg] }]}>
          <Icon name="dog" size={icon} color={tint.fg} strokeWidth={1.6} />
        </View>
      )}
      {mine ? (
        <View style={[styles.cam, { backgroundColor: c.bgLayerDefault, borderColor: c.strokeNeutralSubtle }]}>
          <Icon name="camera" size={16} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
  cam: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    width: 32,
    height: 32,
    borderRadius: 9999,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
