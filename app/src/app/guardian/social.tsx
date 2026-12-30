import { Planned } from '@/components/Planned';
import { Screen } from '@/components/Screen';

export default function GuardianSocial() {
  return (
    <Screen title="우리 동네">
      <Planned
        canvas="11, 12, 11-1~11-3"
        items={[
          '산책 기록 피드',
          '동네 이야기(커뮤니티)',
          '글쓰기',
        ]}
      />
    </Screen>
  );
}
