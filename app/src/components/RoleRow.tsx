import { router } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';

import { useAuth } from '@/lib/auth';
import { startRole } from '@/lib/sitter';

import { LinkRow } from './SettingRows';

/** 더보기: 다른 역할의 화면으로 가요. 처음이면 그 역할을 시작할지 물어봐요. */
export function RoleRow({ to }: { to: 'guardian' | 'sitter' }) {
  const { profile, refreshProfile } = useAuth();
  const [busy, setBusy] = useState(false);
  const has = !profile || (to === 'sitter' ? profile.is_sitter : profile.is_guardian);
  const name = to === 'sitter' ? '시터' : '보호자';
  const go = () => router.replace(`/${to}`);

  async function start() {
    if (!profile || busy) return;
    setBusy(true);
    const ok = await startRole(to, profile);
    if (ok) await refreshProfile();
    setBusy(false);
    if (ok) go();
    else Alert.alert('시작하지 못했어요', '잠시 뒤에 다시 시도해 주세요.');
  }

  if (has) return <LinkRow title={`${name} 화면으로 바꾸기`} onPress={go} />;
  return to === 'sitter' ? (
    <LinkRow
      title="시터로도 활동하기"
      note="이웃 강아지를 산책시키고 돈을 받아요"
      onPress={() =>
        Alert.alert('시터로도 활동할까요?', '보호자 계정은 그대로 쓸 수 있어요. 운영팀이 확인한 뒤부터 요청을 받아요.', [
          { text: '취소', style: 'cancel' },
          { text: '시작하기', onPress: start },
        ])
      }
    />
  ) : (
    <LinkRow title="보호자로도 시작하기" note="내 강아지 산책을 이웃에게 맡겨요" onPress={start} />
  );
}
