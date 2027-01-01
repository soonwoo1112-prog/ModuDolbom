import { useState } from 'react';
import { View } from 'react-native';

import { signInWithEmailLink } from '@/lib/auth';
import { spacing } from '@/theme';

import { Button } from './Button';
import { TextField } from './TextField';

/**
 * 개발 중에만 써요(__DEV__). 메일 링크는 요청한 기기에서 열어야 하는데 시뮬레이터에는 메일이 없어서,
 * 맥에서 복사한 링크를 붙여 넣어 로그인해요. 6자리 코드 로그인으로 바꾸면 지워요.
 */
export function DevEmailLink() {
  const [link, setLink] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    setBusy(true);
    setError(await signInWithEmailLink(link));
    setBusy(false);
  }

  return (
    <View style={{ marginTop: spacing.x6, gap: spacing.x3 }}>
      <TextField
        label="개발용 · 메일 링크 붙여넣기"
        value={link}
        onChangeText={(v) => {
          setLink(v);
          setError(null);
        }}
        placeholder="https://…"
        autoCapitalize="none"
        autoCorrect={false}
        help="메일의 Sign in 링크를 누르지 말고 주소만 복사해 주세요"
        error={error}
      />
      {link ? <Button variant="neutral" size="medium" label="붙여 넣은 링크로 로그인" loading={busy} onPress={submit} /> : null}
    </View>
  );
}
