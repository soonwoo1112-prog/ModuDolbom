import { Planned } from '@/components/Planned';
import { Screen } from '@/components/Screen';

export default function SitterChats() {
  return (
    <Screen title="채팅">
      <Planned
        canvas="6-0, 6"
        items={[
          '확정, 대기 중, 진행 중, 지난 대화, 안 읽음, 보관함',
          '대화에서 예약 확정',
        ]}
      />
    </Screen>
  );
}
