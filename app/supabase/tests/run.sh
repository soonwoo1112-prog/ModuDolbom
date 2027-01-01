#!/usr/bin/env bash
# 로컬 PostgreSQL로 마이그레이션과 예약 흐름, 대기 신청 테스트를 돌린다. Supabase 계정 없이 확인할 수 있다.
# 필요: PostgreSQL 15 이상(initdb, pg_ctl, psql). 실행: bash supabase/tests/run.sh
set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
root="$(cd "$here/.." && pwd)"
bin="${PG_BIN:-$(ls -d /usr/lib/postgresql/*/bin 2>/dev/null | sort -V | tail -1)}"
work="$(mktemp -d)"
port="${PG_PORT:-54329}"

run() { if [ "$(id -u)" = 0 ]; then su postgres -s /bin/bash -c "$*"; else bash -c "$*"; fi; }
[ "$(id -u)" = 0 ] && chown postgres "$work"

cleanup() { run "'$bin/pg_ctl' -D '$work/db' -m immediate stop >/dev/null 2>&1 || true"; rm -rf "$work"; }
trap cleanup EXIT

run "'$bin/initdb' -D '$work/db' -U postgres -A trust --locale=C.UTF-8 >/dev/null"
run "'$bin/pg_ctl' -D '$work/db' -o '-p $port -k $work -c listen_addresses=' -l '$work/log' -w start >/dev/null"

psql_() { run "psql -X -q -v ON_ERROR_STOP=1 -h '$work' -p $port -U postgres -d postgres $*"; }

psql_ "-f '$here/supabase-stub.sql'"
for f in "$root"/migrations/*.sql; do
  echo "마이그레이션: $(basename "$f")"
  psql_ "-f '$f'"
done
psql_ "-o /dev/null -f '$here/booking-flow.test.sql' -f '$here/address.test.sql' -f '$here/sitter-settings.test.sql' -f '$here/waitlist.test.sql'" 2>&1 | sed 's/^psql:[^ ]* NOTICE:  /  /'
