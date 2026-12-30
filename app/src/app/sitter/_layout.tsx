import { RoleTabs, type TabSpec } from '@/components/tabs/RoleTabs';

/** 시터 하단 탭: 오늘, 채팅, 소셜, 캘린더, 더보기 (docs/product/app-structure.md) */
const tabs: TabSpec[] = [
  { name: 'index', label: '오늘', sf: 'sun.max', md: 'today' },
  { name: 'chats', label: '채팅', sf: 'bubble.left.and.bubble.right', md: 'chat' },
  { name: 'social', label: '소셜', sf: 'person.2', md: 'groups' },
  { name: 'calendar', label: '캘린더', sf: 'calendar', md: 'calendar_month' },
  { name: 'more', label: '더보기', sf: 'ellipsis', md: 'more_horiz' },
];

export default function SitterLayout() {
  return <RoleTabs tabs={tabs} />;
}
