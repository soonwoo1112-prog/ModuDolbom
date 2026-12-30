import { NativeTabs } from 'expo-router/native-tabs';
import type { AndroidSymbol, SFSymbol } from 'expo-symbols';

import { useColors } from '@/theme';

export type TabSpec = {
  /** 이 폴더 안의 화면 파일 이름. 예: "index", "chats" */
  name: string;
  label: string;
  /** iOS SF Symbol */
  sf: SFSymbol;
  /** Android Material 아이콘 */
  md: AndroidSymbol;
};

/**
 * 하단 탭 5개. iOS와 Android는 OS의 기본 탭 바(iOS는 리퀴드 글라스)를 써요.
 * 색은 디자인 시스템: 고른 탭만 숲 초록.
 */
export function RoleTabs({ tabs }: { tabs: TabSpec[] }) {
  const c = useColors();
  return (
    <NativeTabs
      tintColor={c.fgBrand}
      backgroundColor={c.bgLayerDefault}
      iconColor={{ default: c.fgNeutralSubtle, selected: c.fgBrand }}
      labelStyle={{
        default: { color: c.fgNeutralSubtle, fontFamily: 'SUIT-Medium' },
        selected: { color: c.fgBrand, fontFamily: 'SUIT-Bold' },
      }}>
      {tabs.map((tab) => (
        <NativeTabs.Trigger key={tab.name} name={tab.name}>
          <NativeTabs.Trigger.Label>{tab.label}</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={tab.sf} md={tab.md} />
        </NativeTabs.Trigger>
      ))}
    </NativeTabs>
  );
}
