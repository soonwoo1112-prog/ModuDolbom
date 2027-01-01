/** 카카오 우편번호 검색에서 고른 주소 */
export type PickedAddress = {
  road: string;
  /** 법정동 코드 10자리. 열린 동네인지 볼 때 써요 */
  dongCode: string;
  dongName: string;
  /** 아파트일 때만 건물관리번호. 나중에 "같은 아파트" 표시에 써요 */
  complexId: string | null;
  buildingName: string | null;
};

/** 검색 화면이 보낸 메시지(JSON)를 읽어요. 주소가 아니면 null */
export function parsePostcode(message: string): PickedAddress | null {
  let d: Record<string, unknown>;
  try {
    d = JSON.parse(message);
  } catch {
    return null;
  }
  if (!d || typeof d !== 'object') return null;
  const text = (k: string) => (typeof d[k] === 'string' ? (d[k] as string).trim() : '');
  const road = text('roadAddress') || text('autoRoadAddress') || text('address');
  if (!road || !/^\d{10}$/.test(text('bcode'))) return null;
  return {
    road,
    dongCode: text('bcode'),
    dongName: text('bname'),
    complexId: text('apartment') === 'Y' ? text('buildingCode') || null : null,
    buildingName: text('buildingName') || null,
  };
}

/** 키가 필요 없는 카카오(다음) 우편번호 서비스 */
export const POSTCODE_SCRIPT = 'https://t1.kakaocdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js';

/** 주소를 고르면 window.__send(JSON)를 부르는 검색 상자를 #box에 붙여요. 불러오지 못하면 __send('error') */
export const POSTCODE_BOOT = `
(function () {
  var s = document.createElement('script');
  s.onerror = function () { window.__send('error'); };
  s.onload = function () {
    var P = (window.kakao && window.kakao.Postcode) || (window.daum && window.daum.Postcode);
    if (!P) return window.__send('error');
    new P({
      oncomplete: function (data) { window.__send(JSON.stringify(data)); },
      width: '100%', height: '100%', hideMapBtn: true, hideEngBtn: true
    }).embed(document.getElementById('box'), { autoClose: false });
  };
  s.src = '${POSTCODE_SCRIPT}';
  document.head.appendChild(s);
})();`;
