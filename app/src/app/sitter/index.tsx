import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Icon, type IconName } from '@/components/Icon';
import { Screen } from '@/components/Screen';
import { useOnFocus } from '@/hooks/use-on-focus';
import { useMySitter } from '@/lib/sitter';
import { spacing, useColors } from '@/theme';

/** 캔버스 5(오늘 탭), 21-2(가입 심사 중). 새 요청과 오늘 예약은 요청 받기를 만들 때 넣어요. */
export default function SitterToday() {
  const { settings, status, ready, error, refresh } = useMySitter();
  useOnFocus(refresh);

  const openSettings = () => router.push('/sitter-settings');

  if (!settings) {
    return (
      <Screen title="오늘">
        {error ? <Notice icon="alert" title={error} action="다시 불러오기" onPress={refresh} /> : null}
      </Screen>
    );
  }
  if (!ready && status === 'applied') {
    return (
      <Screen title="시터로 시작해 볼까요?">
        <Notice
          icon="footprints"
          title="서비스 설정부터 정해 주세요"
          body="가격, 일하는 시간, 사는 곳을 정하면 운영팀이 확인해요. 나중에 언제든 바꿀 수 있어요"
          action="서비스 설정하기"
          primary
          onPress={openSettings}
        />
      </Screen>
    );
  }
  if (status === 'applied') {
    return (
      <Screen title="가입 심사 중이에요">
        <Notice icon="clock" title="운영팀이 확인하고 있어요" body="승인되면 이 화면에서 새 요청을 받을 수 있어요" action="서비스 설정 보기" onPress={openSettings} />
      </Screen>
    );
  }
  if (status !== 'approved') {
    return (
      <Screen title="오늘">
        <Notice
          icon="alert"
          title={status === 'suspended' ? '지금은 활동이 멈춰 있어요' : '시터 활동을 그만뒀어요'}
          body="새 요청을 받을 수 없어요. 궁금한 점은 운영팀에 물어봐 주세요"
        />
      </Screen>
    );
  }
  return (
    <Screen title="오늘">
      <Notice
        icon="bell"
        title={settings.is_visible ? '아직 새 요청이 없어요' : '지금은 쉬는 중이에요'}
        body={settings.is_visible ? '요청이 오면 여기 맨 위에 보여요' : '보호자 검색에 보이지 않아요. 서비스 설정에서 다시 켤 수 있어요'}
        action="서비스 설정 보기"
        onPress={openSettings}
      />
    </Screen>
  );
}

type NoticeProps = { icon: IconName; title: string; body?: string; action?: string; primary?: boolean; onPress?: () => void };

function Notice({ icon, title, body, action, primary, onPress }: NoticeProps) {
  const c = useColors();
  return (
    <View style={styles.notice}>
      <View style={[styles.icon, { backgroundColor: c.bgNeutralWeak }]}>
        <Icon name={icon} color="fgNeutralMuted" />
      </View>
      <AppText variant="cardTitle" style={styles.centerText}>
        {title}
      </AppText>
      {body ? (
        <AppText variant="body" color="fgNeutralSubtle" style={styles.centerText}>
          {body}
        </AppText>
      ) : null}
      {action && onPress ? (
        <View style={styles.action}>
          <Button size="medium" variant={primary ? 'brand' : 'neutral'} label={action} onPress={onPress} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  notice: { alignItems: 'center', paddingVertical: spacing.x10, gap: spacing.x1 },
  icon: { width: 56, height: 56, borderRadius: 9999, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.x3 },
  centerText: { textAlign: 'center' },
  action: { marginTop: spacing.x5 },
});
