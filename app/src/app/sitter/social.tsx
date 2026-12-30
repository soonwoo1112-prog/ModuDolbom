import { Planned } from '@/components/Planned';
import { Screen } from '@/components/Screen';

export default function SitterSocial() {
  return (
    <Screen title="우리 동네">
      <Planned
        canvas="11, 12"
        items={[
          '산책 기록 피드(보호자가 허용한 기록만 게시)',
          '내 기록 모아보기',
        ]}
      />
    </Screen>
  );
}
