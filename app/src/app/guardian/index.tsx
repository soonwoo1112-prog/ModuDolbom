import { Planned } from '@/components/Planned';
import { Screen } from '@/components/Screen';

export default function GuardianBook() {
  return (
    <Screen title="누구를 산책시킬까요?">
      <Planned
        canvas="1R, 1-1~1-4, 2, 3-0, 3"
        items={[
          '강아지 고르기',
          '산책 길이(30·60·90분)',
          '날짜(한 번/반복)와 시간',
          '주소와 픽업 안내',
          '추천 시터 고르고 한 번에 요청',
          '요청 현황',
        ]}
      />
    </Screen>
  );
}
