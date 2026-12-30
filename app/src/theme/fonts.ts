/**
 * 앱 글꼴: SUIT (SIL Open Font License 1.1, assets/fonts/SUIT-LICENSE.txt).
 *
 * 디자인 시스템은 제목·숫자에 SUIT, 본문에 기기 기본 글꼴을 정해 두었지만,
 * 기본 글꼴이 정돈돼 보이지 않아 2026-12-30에 본문까지 SUIT로 통일했어요.
 *
 * 안드로이드는 글꼴 하나에 굵기를 바꿔 쓰지 못해서, 굵기마다 파일을 따로 불러와 이름으로 골라요.
 */
export const FONT_FILES = {
  'SUIT-Regular': require('@/assets/fonts/SUIT-Regular.ttf'),
  'SUIT-Medium': require('@/assets/fonts/SUIT-Medium.ttf'),
  'SUIT-SemiBold': require('@/assets/fonts/SUIT-SemiBold.ttf'),
  'SUIT-Bold': require('@/assets/fonts/SUIT-Bold.ttf'),
  'SUIT-ExtraBold': require('@/assets/fonts/SUIT-ExtraBold.ttf'),
} as const;

export type FontName = keyof typeof FONT_FILES;

/** 디자인 시스템의 굵기(400, 500, 700 …)를 SUIT 파일 이름으로 */
export function fontForWeight(weight: string): FontName {
  const w = Number(weight);
  if (w >= 800) return 'SUIT-ExtraBold';
  if (w >= 700) return 'SUIT-Bold';
  if (w >= 600) return 'SUIT-SemiBold';
  if (w >= 500) return 'SUIT-Medium';
  return 'SUIT-Regular';
}
