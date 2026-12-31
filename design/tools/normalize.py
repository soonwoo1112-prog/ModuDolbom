"""캔버스 스타일을 토큰 v4 규칙에 맞춰요(디자인 시스템 quality-bar.md 4-1, 4-2).

- 글자 크기: 단계 10가지(12, 13, 14, 16, 17, 20, 22, 26, 30, 34px)의 가장 가까운 값으로, 줄 간격도 그 단계 값으로
- 여백(padding, margin, gap): 4px 격자의 가장 가까운 값으로(1, 2px는 그대로)
- 화면 좌우 여백: 16px을 20px로(padding과 margin의 좌우 값)

쓰는 법: python3 design/tools/normalize.py <파일>...  (.css 전체, .dc.html은 style="..." 안만 바꿔요)
"""
import re, sys

SCALE = {12: 16, 13: 19, 14: 20, 16: 24, 17: 24, 20: 28, 22: 30, 26: 36, 30: 40, 34: 42}
SIZE_MAP = {11: 12, 15: 16, 18: 17, 19: 20, 21: 20, 23: 22, 24: 22, 25: 26, 27: 26, 28: 26, 29: 30, 31: 30, 32: 30, 33: 34, 35: 34}

def px(v, unit):
    return float(v) * 16 if unit == 'rem' else float(v)

def fmt(n):
    n = round(n)
    return f'{n / 16:g}rem'

def fmt_px(n):
    return f'{int(n)}px' if n else '0'

def snap_size(s):
    s = round(s)
    if s in SCALE: return s
    if s in SIZE_MAP: return SIZE_MAP[s]
    return s  # 34px보다 큰 숫자(지도 위 큰 숫자 등)는 그대로

def snap_space(n):
    a = abs(n)
    if a <= 2 or a == 0: return n
    s = 4 * round(a / 4 + 1e-9) if a % 4 != 2 else a + 2  # 6→8, 10→12, 14→16 (가운데면 큰 쪽)
    return s if n > 0 else -s

NUM = r'(-?[\d.]+)(px|rem)'

def fix_font_shorthand(m):
    pre, size, su, lh, lu = m.group(1), m.group(2), m.group(3), m.group(4), m.group(5)
    s = snap_size(px(size, su))
    if lu is None:  # 줄 간격이 숫자(배수)면 그대로
        return f'{pre}{fmt(s * 1)}/{lh}'
    return f'{pre}{fmt(s)}/{fmt(SCALE.get(s, px(lh, lu)))}'

def fix_decls(block):
    # font shorthand: "font: 700 1.125rem/1.5rem ..."
    block = re.sub(r'(font:\s*(?:\d{3}\s+)?)([\d.]+)(px|rem)/([\d.]+)(px|rem)?', fix_font_shorthand, block)
    # font-size (+ 같은 규칙 안 line-height)
    fs = re.search(r'font-size:\s*' + NUM, block)
    if fs:
        s = snap_size(px(fs.group(1), fs.group(2)))
        unit = fs.group(2)
        block = block[:fs.start()] + f'font-size: {fmt(s) if unit == "rem" else fmt_px(s)}' + block[fs.end():]
        lh = re.search(r'line-height:\s*' + NUM, block)
        if lh and s in SCALE:
            block = block[:lh.start()] + f'line-height: {fmt(SCALE[s]) if lh.group(2) == "rem" else fmt_px(SCALE[s])}' + block[lh.end():]
    # 여백
    def sp(m):
        prop, vals = m.group(1), m.group(2)
        parts = vals.split()
        out = []
        for i, p in enumerate(parts):
            mm = re.fullmatch(NUM, p)
            if not mm:
                out.append(p); continue
            n = snap_space(px(mm.group(1), mm.group(2)))
            horizontal = (prop in ('padding-left', 'padding-right', 'margin-left', 'margin-right', 'padding-inline', 'margin-inline')) or \
                         (prop in ('padding', 'margin') and ((len(parts) in (2, 3) and i == 1) or (len(parts) == 4 and i in (1, 3))))
            if horizontal and abs(n) == 16:
                n = 20 if n > 0 else -20
            out.append(fmt_px(n) if mm.group(2) == 'px' or True else fmt(n))
        return f'{prop}: {" ".join(out)}'
    block = re.sub(r'\b(padding(?:-(?:top|bottom|left|right|inline|block))?|margin(?:-(?:top|bottom|left|right|inline|block))?|gap|row-gap|column-gap)\s*:\s*([^;"}]+)', sp, block)
    return block

def run_css(text):
    return re.sub(r'\{([^{}]*)\}', lambda m: '{' + fix_decls(m.group(1)) + '}', text)

def run_html(text):
    return re.sub(r'style="([^"]*)"', lambda m: 'style="' + (fix_decls(m.group(1)) if '{{' not in m.group(1) else m.group(1)) + '"', text)

if __name__ == '__main__':
    for f in sys.argv[1:]:
        t = open(f).read()
        n = run_css(t) if f.endswith('.css') else run_html(t)
        if n != t:
            open(f, 'w').write(n)
            print('changed', f)
