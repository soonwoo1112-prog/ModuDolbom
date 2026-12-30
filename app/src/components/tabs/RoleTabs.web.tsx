import { Tabs } from 'expo-router/js-tabs';
import { SymbolView } from 'expo-symbols';

import { size, textStyle, useColors } from '@/theme';

import type { TabSpec } from './RoleTabs';

export type { TabSpec } from './RoleTabs';

/**
 * 웹 미리보기용 하단 탭. 휴대폰은 RoleTabs.tsx(OS 기본 탭 바)를 써요.
 * 웹에서는 OS 탭 바가 없어서, 같은 탭을 화면 아래에 그려요.
 */
export function RoleTabs({ tabs }: { tabs: TabSpec[] }) {
  const c = useColors();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: c.fgBrand,
        tabBarInactiveTintColor: c.fgNeutralSubtle,
        tabBarStyle: {
          height: size.bottomNavigation,
          backgroundColor: c.bgLayerDefault,
          borderTopColor: c.strokeNeutralSubtle,
        },
        tabBarLabelStyle: textStyle('tag'),
      }}>
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.label,
            tabBarIcon: ({ color }) => (
              <SymbolView name={{ web: tab.md }} tintColor={color} size={size.icon} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
