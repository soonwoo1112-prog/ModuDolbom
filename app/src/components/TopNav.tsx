import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { size, spacing } from '@/theme';

import { AppText } from './AppText';

type Props = {
  title?: string;
  /** 오른쪽 글자. 예: "1/2" */
  right?: string;
  onBack?: () => void;
};

/** 상단 바(56px): 뒤로 가기, 가운데 제목 */
export function TopNav({ title, right, onBack }: Props) {
  return (
    <View style={styles.bar}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="뒤로 가기"
        hitSlop={12}
        style={styles.side}
        onPress={onBack ?? (() => (router.canGoBack() ? router.back() : router.replace('/')))}>
        <AppText variant="sectionTitle" color="fgNeutral">
          ‹
        </AppText>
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
  bar: {
    height: size.topNavigation,
    paddingHorizontal: spacing.x2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  side: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  right: { alignItems: 'flex-end', paddingRight: spacing.x2 },
  title: { flex: 1, textAlign: 'center' },
});
