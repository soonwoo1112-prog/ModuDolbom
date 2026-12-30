import { Planned } from '@/components/Planned';
import { Screen } from '@/components/Screen';

export default function SitterCalendar() {
  return (
    <Screen title="캘린더">
      <Planned
        canvas="14, 14-1, 14-2"
        items={[
          '날짜마다 강아지 사진으로 예약 표시',
          '일할 수 있는 날·시간 켜고 끄기',
        ]}
      />
    </Screen>
  );
}
