import { Planned } from '@/components/Planned';
import { Screen } from '@/components/Screen';

export default function SitterToday() {
  return (
    <Screen title="오늘">
      <Planned
        canvas="5, 5-1, 7, 8"
        items={[
          '새 요청(맨 위): 대화창 열기 또는 거절',
          '오늘 예약',
          '한 번 터치로 산책 시작(GPS 기록)',
          '산책 기록 보내기',
        ]}
      />
    </Screen>
  );
}
