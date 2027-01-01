import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

import { POSTCODE_BOOT } from '@/lib/postcode';

export type PostcodeProps = { onMessage: (message: string) => void };

const HTML = `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<style>html,body,#box{margin:0;width:100%;height:100%}</style></head><body><div id="box"></div>
<script>window.__send=function(m){window.ReactNativeWebView.postMessage(m)};${POSTCODE_BOOT}</script></body></html>`;

/** 카카오 우편번호 검색. 고르면 주소 JSON을, 불러오지 못하면 'error'를 보내요. */
export function PostcodeSearch({ onMessage }: PostcodeProps) {
  return (
    <WebView
      // 주소가 없는 화면(about:blank)에서는 검색 서비스가 열리지 않아서 기준 주소를 줘요
      source={{ html: HTML, baseUrl: 'https://postcode.map.kakao.com' }}
      originWhitelist={['*']}
      onMessage={(e) => onMessage(e.nativeEvent.data)}
      onError={() => onMessage('error')}
      style={styles.flex}
    />
  );
}

const styles = StyleSheet.create({ flex: { flex: 1 } });
