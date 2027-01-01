type Input = {
  signedIn: boolean;
  joined: boolean;
  /** 로그인 전에 열린 동네를 골랐는지 */
  hasDong: boolean;
  profile: { is_guardian: boolean; is_sitter: boolean } | null;
};

/** 지금 상태에서 있어야 할 첫 화면(src/app 안의 화면 이름) */
export function homeRoute({ signedIn, joined, hasDong, profile }: Input): 'area' | 'login' | 'onboarding' | 'guardian' | 'sitter' | 'index' {
  if (!signedIn) return hasDong ? 'login' : 'area';
  if (!joined) return 'onboarding';
  if (profile?.is_guardian && !profile.is_sitter) return 'guardian';
  if (profile?.is_sitter && !profile.is_guardian) return 'sitter';
  return 'index';
}
