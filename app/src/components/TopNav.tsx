import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { size, spacing, useColors } from '@/theme';

import { AppText } from './AppText';
import { Icon } from './Icon';

type Props = {
  title?: string;
  /** 오른쪽 글자. 예: "1/2" */
  right?: string;
  onBack?: () => void;
  backLabel?: string;
};

/** 상단 바(components.md TopNav): 56px, 뒤로 가기 아이콘 44 영역, 가운데 제목. */
export function TopNav({ title, right, onBack, backLabel = '뒤로 가기' }: Props) {
  const c = useColors();
  return (
    <View style={styles.bar}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={backLabel}
        style={({ pressed }) => [styles.side, { borderRadius: 9999, backgroundColor: pressed ? c.bgTransparentPressed : 'transparent' }]}
        onPress={onBack ?? (() => (router.canGoBack() ? router.back() : router.replace('/')))}>
        <Icon name="chevron-left" />
      </Pressable>
      <AppText variant="cardTitle" accessibilityRole="header" numberOfLines={1} style={styles.title}>
        {title ?? ''}
      </AppText>
      <View style={[styles.side, styles.right]}>
        {right ? (
          <AppText variant="label" color="fgNeutralSubtle">
            {right}
          </AppText>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { height: size.topNavigation, paddingHorizontal: spacing.x1, flexDirection: 'row', alignItems: 'center' },
  side: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  right: { width: 64, alignItems: 'flex-end', paddingRight: spacing.x4 },
  title: { flex: 1, textAlign: 'center' },
});
