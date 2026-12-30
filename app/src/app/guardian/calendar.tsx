import { Planned } from '@/components/Planned';
import { Screen } from '@/components/Screen';

export default function GuardianCalendar() {
  return (
    <Screen title="캘린더">
      <Planned
        canvas="13, 13-1"
        items={[
          '확정된 예약을 날짜에 표시',
          '날짜를 누르면 그날 예약',
        ]}
      />
    </Screen>
  );
}
