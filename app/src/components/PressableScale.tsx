import { useState, type ReactNode } from 'react';
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

type Props = Omit<PressableProps, 'style' | 'children'> & {
  /** 누르는 동안의 모양을 바꾸려면 함수로 줘요. */
  style?: StyleProp<ViewStyle> | ((pressed: boolean) => StyleProp<ViewStyle>);
  /** 바깥(누름 영역)의 배치. 폭, flex처럼 부모 안에서의 자리를 정할 때 써요. */
  outerStyle?: StyleProp<ViewStyle>;
  /** 누르는 동안 크기. 디자인 시스템 motion.pressScale 0.97, 가로 200px 넘는 것은 0.98 */
  scale?: number;
  children?: ReactNode | ((pressed: boolean) => ReactNode);
};

/**
 * 누르면 120ms 동안 살짝 줄어드는 누름 영역(디자인 시스템 components.md 공통 규칙).
 * 불투명도로 누름을 표현하지 않아요. 줄이기 설정이 켜져 있으면 크기는 그대로예요.
 */
export function PressableScale({ style, outerStyle, scale = 0.97, children, onPressIn, onPressOut, disabled, ...rest }: Props) {
  const reduce = useReducedMotion();
  const s = useSharedValue(1);
  const [pressed, setPressed] = useState(false);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: s.get() }] }));
  return (
    <Pressable
      disabled={disabled}
      style={outerStyle}
      onPressIn={(e) => {
        setPressed(true);
        if (!reduce) s.set(withTiming(scale, { duration: 120 }));
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        setPressed(false);
        s.set(withTiming(1, { duration: 120 }));
        onPressOut?.(e);
      }}
      {...rest}>
      <Animated.View style={[typeof style === 'function' ? style(pressed) : style, animated]}>
        {typeof children === 'function' ? children(pressed) : children}
      </Animated.View>
    </Pressable>
  );
}
