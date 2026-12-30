# Design: 모두돌봄

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

- Brand book and live component previews: the Claude Design System artifact <https://claude.ai/artifact/E4ZG6scBSJ4dygGEngKh3E> (private until shared).
- Source of truth in this repo: `design/system/tokens.json`. `design/tokens.css` mirrors it; `design/system/components/bundle.css` holds the component rules; `design/system/README.md` is the brand book.
- Structure follows 당근's SEED Design (Apache-2.0) by the owner's request: see `design/seed-reference.md`. SEED's structure is borrowed, not its identity: no carrot orange, no 매너온도, no Karrot icons.

## System
- Genre: modern-minimal (SEED-structured mobile app)
- Shape of the first page: app screen (mobile, bottom navigation with 5 tabs)
- Theme: custom (vibe: "flat white neighbourhood app, one forest green"), replaces the earlier Hum deal by the owner's request
- Axes: light/system-sans/forest-green · posture: one accent · light and dark themes

## Tokens
`design/tokens.css` is what a page imports. Names follow SEED's role grammar `bg|fg|stroke`-`role`-`strength`:
```css
:root {
  --bg-layer-default: oklch(100% 0 150);  --bg-layer-basement: oklch(96.5% 0.004 150);  --bg-neutral-weak: oklch(95.5% 0.004 150);
  --fg-neutral: oklch(20% 0.01 150);  --fg-neutral-muted: oklch(40% 0.01 150);  --fg-neutral-subtle: oklch(52% 0.008 150);
  --bg-brand-solid: oklch(50% 0.13 152);  --bg-brand-weak: oklch(96.5% 0.025 152);  --fg-brand: oklch(46% 0.12 152);  --fg-on-brand-solid: oklch(100% 0 150);
  --bg-neutral-solid: oklch(25% 0.01 150);  --fg-critical: oklch(50% 0.19 27);  --fg-informative: oklch(50% 0.16 250);
  --stroke-neutral-subtle: oklch(92% 0.004 150);  --stroke-neutral-solid: oklch(60% 0.006 150);  --stroke-focus-ring: oklch(52% 0.16 250);
  --font-sans: "SUIT", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Pretendard Variable", Pretendard, "Noto Sans KR", "Malgun Gothic", sans-serif;
  --x1: 4px; --x2: 8px; --x3: 12px; --x4: 16px; --x5: 20px; --x6: 24px; --x8: 32px; --x10: 40px; --x14: 56px;
  --gutter: 20px; --stack-title: 8px; --stack-section: 32px; --cta-gap: 12px;
  --r2: 8px; --r3: 12px; --r4: 16px; --full: 9999px;
  --button-medium: 40px; --button-large: 56px; --input-large: 52px; --top-navigation: 56px; --bottom-navigation: 56px;
}
```
38 colour tokens in two themes; every text pair holds 4.5:1 and every control border and focus ring 3:1 in both. Forest green marks only the one primary action per screen, the 같은 아파트 badge and the checked checkbox; a selected card or row is neutral (2px `fg-neutral` border and a black tick); everything else is neutral. Type is SUIT for all text (since 2026-12-30) in 400/500/600/700, with 800 only for the login and completion line, used through semantic styles: `hero-title` 30/40 800, `screen-title` 26/36 700, `section-title` 20/28 700, `card-title` 17/24 700, `button-large` 17/24 600, `list-title` 16/22 600, `body` 16/24, `label` 14/20 500, `detail` 13/19, `tag` 12/16 500, `figure` 34/42 700. Ten sizes in all; 15px and 18px are not in the scale.

## Controls
- Primary: `bg-brand-solid` flat fill · `r3` at Medium 40px, `r4` at Large 56px (full-width bottom CTA) · white label, SemiBold 17px.
- Secondary: Neutral Solid (`bg-neutral-solid`), Neutral Weak (`bg-neutral-weak`, the default), Neutral Outline, Ghost · same radius and heights.
- Pressed: the pressed colour token plus a scale of 0.97 (0.98 over 200px wide) for 120ms; never opacity; neighbours never move.
- Selected state: a 2px `fg-neutral` border and a tick (black circle, white check), or a `bg-neutral-solid` fill for chips; never colour alone, never green; the checkbox is the one brand-filled control.
- While something is still to choose, the bottom button's place says what to do in a neutral fill instead of showing a greyed-out button; once chosen it turns green and names the answer ("보리와 산책 맡기기").
- One left edge: every screen's title, body, list text, inputs and buttons start at the 20px gutter.
- Icons are Lucide line icons at 24px (`design/system/icons/`); typed glyphs (‹ ✓ +) are never used as icons.
- Per-component sizes, states and spacing for the app: `design/system/components.md`.
- Every data region draws loading (Skeleton), empty and error (Result Section) and full.
- Type sizes and line heights are written in rem (16px = 1rem), never px, so the system text size setting scales them; the app build maps them to Dynamic Type and Android font scale.
- Touch targets are at least 44px; the profile opens from a row's photo, the rest of the row selects.

## Motion
- No overshoot springs: lenses, checks and taps settle on `--ease-out-expo` without bouncing past their size.
- Character: brisk; press 120ms, a selection mark 180ms, things that arrive 280ms rising 12px on `--ease-out-expo`; screen transitions follow the platform; a step that advances on tap shows the selection for 180ms first; under reduced motion the shrink, rise and shimmer stop and only colour changes. Light haptics on select and on completion.

## Feed posts (decided by blind test, 2026-11-09)
- A post keeps the shape of what it holds: a walk post leads with a 4:3 photo, then one fact line (dog name in Bold, then duration, distance, place), then the text; a guardian's note leads with the text and a smaller square photo; a short post sits as a thumbnail beside its text.
- The author is a small byline under the post (initial, name, time) that links to the profile; there is no per-post "ask this sitter" button.
- The feed opens with the dogs walked in the neighbourhood today, as photos with names; tapping one shows only that dog's posts. Posts sort by most likes by default, with latest as the other choice.
- The same post layout is used in the sitter profile's and the dog profile's walk-record tabs (no author byline on the sitter's own tab; on the dog's tab the bold name is who walked).
- The same test kept the form-led booking screen (1) and the tabbed sitter profile (2-1) over sentence-led and photo-led versions, so those patterns are not adopted.

## Direction under review (owner, 2026-11-09)
The owner finds the current screens unconvincing overall and wants the next pass to follow apps that feel obvious to use: Toss (bold motion that reads as professional), KREAM, Apple's built-in apps, Karrot. Plain, intuitive structure where each screen says exactly what it is.

## Booking home (decided 2026-11-10)
- The booking screen is the step flow (1R), chosen in a blind test; its 시터 찾기 button sits at the end of the flow, not pinned (second blind test, small phones).
- Under the first question: a full-width neutral 직접 산책 나가기 button, then two blocks whose order follows the guardian. Someone who has booked before sees their dog's news first (the upcoming walk, or the last walk record) and then the neighbourhood; someone new sees only the neighbourhood (today's walked dogs and one guardian review). The blocks fold away once a dog is picked.
- Steps (owner's notes, 2026-11-10): pick one or both dogs, then a button names them; the date step shows the month calendar in place: 한 번 takes several dates at once (tap to toggle, then a button), 매주 반복 takes weekdays plus a start and an end date (or no end) and marks every walk day; the time is an alarm-style wheel in 30-minute steps (오전/오후, hour, 00/30); every chosen date shares one time by default, and a switch lists the dates (or weekdays) so each can get its own; the place step selects on a row tap, edits with 수정 on the right, adds and edits addresses in a sheet inside the flow, and keeps the chosen place's pickup note editable below the list.
- The sitter list repeats the chosen conditions on top and prices each sitter for them from the profile price list (60분 is 1.7 times, each extra dog half the 30분 price); 90분 is agreed in chat.
- The guardian chat list is grouped by booking, nearest date first: each booking's details (dogs, dates, time, length, status), then the chats that booking opened.
- 요청 현황 is reachable from the home's 보낸 요청 card and from a pending booking in the chat list; each requested sitter is a plain row that opens its chat (no button per row).
- The sitter side follows the same patterns: the 오늘 tab's request uses the small 대화하기 and 거절 pills, the request detail has one 대화하기 button with a quiet 거절 text button, and the sitter chat list is grouped by walk, nearest first, with finished walks last.
- Both chats share one booking bar: the booking in one line, then three equal 36px pills (확정 or its state, 수정, 정보) with a 44px tap area; only the confirm pill is green.
- Sending requests ends on a completion screen whose main button is 홈으로 가기, since replies take a while; the home then shows the sent request as its first card.
- No sitter counts before the search, no discount, points or video banners (Wayo's home was reviewed and these were left out).

## Signature (unslop pass, 2026-11-10)
- The logo's smiling path is the one signature: the walk route on the booking screen's preview card is drawn with the same arc. Short captions end without a period; text at 17px and under keeps zero tracking.

## Brand (decided 2026-11-09)
- Logo: the side-by-side mark (a neighbour, a paw, a smiling path); files and rules in `design/brand/logo/README.md`.
- Type: SUIT (OFL) for every text style since 2026-12-30 (the app switched first, the tokens followed). Chosen for its rounder, friendlier figures and wide weight range. Multi-line Korean text sits at 1.5 times its size; one-line titles and buttons at about 1.4.
- Research behind the system: `design/system-research.md`.

## Departures from the Hallmark floor, by the owner's SEED request
- System sans as the only face (Hallmark bans system-ui as a default; here it is the brief).
- SEED Tag Group separators between meta items in lists (`md-tags`), drawn as 2px dots, not typed middle dots.
- Lucide icons (ISC) in the bottom navigation, buttons and placeholders.

## Exports
`design/tokens.css` and `design/base.css` in this project; `design/system/` is a copy of the Design System artifact's files (tokens.json, README.md brand book, bundle.css, SUIT font, 16 component previews and guidelines, cover), last synced 2026-11-11 with every decision above.

## Release bar (2026-12-30)
- The standard every screen must pass, the comparison with Toss, Karrot and KREAM, and the measured audit of the canvas (18 type sizes, 40 off-grid spacings, mixed 16/20px left edges) are in `design/system/quality-bar.md`; `app-preview/scripts/audit-spacing.cjs` repeats the measurement.
- A dog without a photo is drawn as a line dog face in that dog's own tint (sand, moss, sky or peach, chosen from its id so it never changes); initials are only for people.
- Our own patterns, kept on purpose: the dog comes first on every surface, answers stack above the question, the bottom button says the next thing to do, the smiling path is the one ornament, and trust is spoken as distance and building (같은 아파트 103동, 120m) before ratings.
- Social grows in four ways: today's walked dogs in the neighbourhood on top, following dogs rather than people, a weekly walk stamp per dog, reactions in dog words (꼬리 흔들기, 같이 걷고 싶어요); plus a lost-dog alert to the whole neighbourhood.
