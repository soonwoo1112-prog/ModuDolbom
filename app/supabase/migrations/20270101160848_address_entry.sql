-- 만나는 곳: 들어오는 방법과 공동현관 비밀번호를 픽업 안내와 따로 저장한다.
-- 픽업 안내는 예약 요청에 담겨 요청받은 시터가 모두 보므로, 비밀번호가 거기 섞이면 안 된다.
-- addresses는 본인만 읽는다(기존 정책 "내 주소만 본다"). 확정된 시터에게 산책 당일에 보여 주는 일은 산책 단계에서 만든다.
alter table public.addresses
  add column entry_method text not null default 'open' check (entry_method in ('code', 'call', 'open')),
  add column entry_code text check (char_length(entry_code) between 1 and 30),
  add column dong_code text check (dong_code ~ '^[0-9]{10}$'),   -- 법정동 코드
  add column dong_name text,
  add column building_name text,
  add constraint addresses_no_code_when_open check (entry_method <> 'open' or entry_code is null),
  add constraint addresses_pickup_note_length check (char_length(pickup_note) <= 300);

alter table public.booking_requests
  add constraint booking_requests_pickup_note_length check (char_length(pickup_note) <= 300);
