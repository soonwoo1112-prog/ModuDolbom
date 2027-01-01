import { router } from 'expo-router';

import { AccountCard } from '@/components/AccountCard';
import { Planned } from '@/components/Planned';
import { RoleRow } from '@/components/RoleRow';
import { Screen } from '@/components/Screen';
import { LinkRow } from '@/components/SettingRows';

export default function SitterMore() {
  return (
    <Screen title="더보기">
      <AccountCard />
      <LinkRow title="서비스 설정" note="가격, 시간, 받는 강아지, 취소 규정" onPress={() => router.push('/sitter-settings')} />
      <RoleRow to="guardian" />
      <Planned
        canvas="15, 15-2~15-4, 2-2"
        items={[
          '프로필 꾸미기',
          '분석, 정산',
          '설정, 고객센터',
        ]}
      />
    </Screen>
  );
}
