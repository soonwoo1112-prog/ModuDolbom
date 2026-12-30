import { Planned } from '@/components/Planned';
import { Screen } from '@/components/Screen';

export default function GuardianChats() {
  return (
    <Screen title="채팅">
      <Planned
        canvas="16-0, 4, 4-1~4-3"
        items={[
          '예약별로 묶인 채팅 목록',
          '대화, 예약 수정 요청, 예약 정보',
          '둘 다 확정하면 예약 완료와 결제',
        ]}
      />
    </Screen>
  );
}
