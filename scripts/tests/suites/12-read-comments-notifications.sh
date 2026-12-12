#!/usr/bin/env bash
# shellcheck shell=bash

test_suite_begin "Read — comments, notifications, audit"

api_get comment/list "targetType=content" "targetId=${TEST_CONTENT_PATH}"
assert_http_2xx "GET comment/list (content)"
assert_result_has "comment list has comments" '(.comments | type) == "array"'

if [[ -n "${FIX_PACKAGE_ID}" ]]; then
  api_get comment/list "targetType=workflow_package" "targetId=${FIX_PACKAGE_ID}"
  assert_http_2xx "GET comment/list (package)"
fi

api_get notification/list
assert_http_2xx "GET notification/list"
assert_result_has "notification list has notifications" '(.notifications | type) == "array"'

api_get notification/unread-count
assert_http_2xx "GET notification/unread-count"
assert_result_has "notification unread-count has unreadCount" 'has("unreadCount")'

api_get audit/list "page=1" "pageSize=10"
assert_http_2xx "GET audit/list"
assert_result_has "audit list has entries" '(.entries | type) == "array"'

# The same instant as UTC, with an offset and without a zone must select the same entries.
audit_total="$(api_result_json | jq -r '.total')"
audit_from_utc="$(api_result_json | jq -r '.entries[-1].createdOn // empty')"
if [[ -n "${audit_from_utc}" && "${audit_total}" -gt 10 ]]; then
  audit_from_offset="$(date -u -d "@$(( $(date -u -d "${audit_from_utc}" +%s) + 3600 ))" '+%Y-%m-%dT%H:%M:%S+01:00')"
  api_get audit/list "page=1" "pageSize=10" "from=${audit_from_utc}"
  audit_from_total="$(api_result_json | jq -r '.total')"
  assert_jq_true "audit list from=${audit_from_utc} narrows the result" \
    "${audit_from_total} < ${audit_total}" '{}'
  for audit_from in "${audit_from_offset}" "${audit_from_utc%Z}"; do
    api_get audit/list "page=1" "pageSize=10" "from=${audit_from}"
    assert_result_field "audit list from=${audit_from} matches UTC" '.total' "${audit_from_total}"
  done
else
  test_skip "audit list from filter" "needs more than one page of audit entries"
fi

api_get audit/list "page=1" "pageSize=10" "from=2999-01-01T00:00"
assert_result_field "audit list from the far future is empty" '.total' "0"

api_get audit/list "page=1" "pageSize=10" "from=tomorrow"
if [[ ! "${LAST_HTTP_STATUS}" =~ ^2 ]]; then
  test_pass "GET audit/list with invalid from is rejected"
else
  test_fail "GET audit/list with invalid from is rejected" "got HTTP ${LAST_HTTP_STATUS}"
fi
