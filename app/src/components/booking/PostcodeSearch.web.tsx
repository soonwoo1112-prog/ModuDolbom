import { useEffect, useEffectEvent } from 'react';

import { POSTCODE_BOOT } from '@/lib/postcode';

import type { PostcodeProps } from './PostcodeSearch';

/** 웹 미리보기에서는 웹뷰 없이 페이지에 바로 붙여요. */
export function PostcodeSearch({ onMessage }: PostcodeProps) {
  const send = useEffectEvent(onMessage);
  useEffect(() => {
    (window as unknown as { __send: (m: string) => void }).__send = (m) => send(m);
    const script = document.createElement('script');
    script.textContent = POSTCODE_BOOT;
    document.body.appendChild(script);
    return () => script.remove();
  }, []);
  return <div id="box" style={{ flex: 1, width: '100%' }} />;
}
