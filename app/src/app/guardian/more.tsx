import { AccountCard } from '@/components/AccountCard';
import { Planned } from '@/components/Planned';
import { RoleRow } from '@/components/RoleRow';
import { Screen } from '@/components/Screen';

export default function GuardianMore() {
  return (
    <Screen title="더보기">
      <AccountCard />
      <RoleRow to="sitter" />
      <Planned
        canvas="16, 16-1, 17"
        items={[
          '프로필, 강아지 정보',
          '결제 수단과 결제 내역',
          '알림, 설정, 고객센터',
        ]}
      />
    </Screen>
  );
}
