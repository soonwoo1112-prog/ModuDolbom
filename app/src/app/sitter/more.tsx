import { AccountCard } from '@/components/AccountCard';
import { Planned } from '@/components/Planned';
import { Screen } from '@/components/Screen';

export default function SitterMore() {
  return (
    <Screen title="더보기">
      <AccountCard />
      <Planned
        canvas="15, 15-1~15-4, 2-2"
        items={[
          '서비스 설정(가격, 예약 마감, 무료 취소 기한)',
          '프로필 꾸미기',
          '분석, 정산',
          '설정, 고객센터',
        ]}
      />
    </Screen>
  );
}
