#!/usr/bin/env bash
# shellcheck shell=bash

test_suite_begin "Mutations — workflow packages"

fixtures_discover_board || return 0
fixtures_create_package || return 0

api_post workflow-package/update-title \
  "workflowPackageId=${FIX_PACKAGE_ID}" \
  "title=${TEST_PREFIX} updated"
assert_http_2xx "POST workflow-package/update-title"

api_post workflow-package/update-description \
  "workflowPackageId=${FIX_PACKAGE_ID}" \
  "description=updated by curl tests"
assert_http_2xx "POST workflow-package/update-description"

api_post workflow-package/update-due-on \
  "workflowPackageId=${FIX_PACKAGE_ID}" \
  "dueOn=2030-06-15"
assert_http_2xx "POST workflow-package/update-due-on"

# Values without a zone are read as UTC, values with an offset keep their instant.
for due_case in \
  "2026-12-20T09:30:00.000Z|2026-12-20T09:30:00Z" \
  "2026-12-20T10:30|2026-12-20T10:30:00Z" \
  "2026-12-20T10:30:00+01:00|2026-12-20T09:30:00Z" \
  "2026-12-20|2026-12-20T00:00:00Z"; do
  due_input="${due_case%%|*}"
  due_expected="${due_case#*|}"
  api_post workflow-package/update-due-on \
    "workflowPackageId=${FIX_PACKAGE_ID}" \
    "dueOn=${due_input}"
  assert_http_2xx "POST workflow-package/update-due-on (${due_input})"
  api_get workflow-package/get "workflowPackageId=${FIX_PACKAGE_ID}"
  assert_result_field "dueOn read back (${due_input})" '.workflowPackage.dueOn' "${due_expected}"
done

api_post workflow-package/update-due-on \
  "workflowPackageId=${FIX_PACKAGE_ID}" \
  "dueOn=tomorrow"
if [[ ! "${LAST_HTTP_STATUS}" =~ ^2 ]]; then
  test_pass "POST workflow-package/update-due-on (invalid) is rejected"
else
  test_fail "POST workflow-package/update-due-on (invalid) is rejected" "got HTTP ${LAST_HTTP_STATUS}"
fi
api_get workflow-package/get "workflowPackageId=${FIX_PACKAGE_ID}"
# due_expected still holds the value the last loop case stored.
assert_result_field "dueOn unchanged after invalid value" '.workflowPackage.dueOn' "${due_expected}"

api_post workflow-package/attach-content \
  "workflowPackageId=${FIX_PACKAGE_ID}" \
  "contentPath=${TEST_CONTENT_PATH}" \
  "displayName=Curl test content"
assert_http_2xx "POST workflow-package/attach-content"

api_get workflow-bypass/check \
  "contentPaths=${TEST_CONTENT_PATH}" \
  "action=publish"
assert_http_2xx "GET workflow-bypass/check (attached content)"
assert_result_has "bypass check has requiresAcknowledgement" 'has("requiresAcknowledgement")'
assert_result_has "bypass check has violations array" '(.violations | type) == "array"'

api_get workflow-package/get "workflowPackageId=${FIX_PACKAGE_ID}"
assert_http_2xx "GET workflow-package/get (after attach)"
assert_result_has "package has content refs" '(.contentRefs | length) >= 1'

api_get workflow-package/get "workflowPackageId=${FIX_PACKAGE_ID}"
assert_http_2xx "GET workflow-package/get"
assert_result_has "package get has workflowPackage" '.workflowPackage.id != null'

api_get workflow-package/details "workflowPackageId=${FIX_PACKAGE_ID}"
assert_http_2xx "GET workflow-package/details"
assert_result_has "package details has attachments" 'has("attachments")'

attachment_id="$(api_result_json | jq -r '(.attachments[0].id // empty)')"
if [[ -z "${attachment_id}" || "${attachment_id}" == "null" ]]; then
  api_get workflow-package/get "workflowPackageId=${FIX_PACKAGE_ID}"
  attachment_id="$(api_result_json | jq -r '(.contentRefs[0].id // empty)')"
fi
if [[ -n "${attachment_id}" && "${attachment_id}" != "null" ]]; then
  api_post workflow-package/remove-attachment \
    "workflowPackageId=${FIX_PACKAGE_ID}" \
    "attachmentId=${attachment_id}"
  assert_http_2xx "POST workflow-package/remove-attachment"
else
  test_skip "POST workflow-package/remove-attachment" "no attachment id from attach"
fi

# Move to in-progress if it exists on the board.
api_get workflow/board "workflowId=${WORKFLOW_ID}"
local_step="$(api_result_json | jq -r '.workflowSteps[1].id // empty')"
if [[ -n "${local_step}" && "${local_step}" != "null" ]]; then
  api_post workflow-package/move \
    "workflowPackageId=${FIX_PACKAGE_ID}" \
    "workflowId=${WORKFLOW_ID}" \
    "workflowStepId=${local_step}" \
    "index=0"
  assert_http_2xx "POST workflow-package/move"
fi

# Positions of a step must stay a gap-free 1000 sequence, otherwise a filtered drop cannot be resolved.
renumber_ids=()
for n in 1 2 3; do
  api_post workflow-package/create \
    "workflowStepId=${WORKFLOW_STEP_ID}" \
    "title=${TEST_PREFIX} renumber ${n}" \
    "description=created by curl tests"
  if [[ ! "${LAST_HTTP_STATUS}" =~ ^2 ]]; then
    test_fail "fixtures: create renumber package ${n}" "HTTP ${LAST_HTTP_STATUS}: $(api_pretty_body)"
    break
  fi
  renumber_ids+=("$(api_result_json | jq -r '.id // .workflowPackage.id // empty')")
done

if [[ "${#renumber_ids[@]}" -eq 3 ]]; then
  api_post workflow-package/move \
    "workflowPackageId=${renumber_ids[2]}" \
    "workflowId=${WORKFLOW_ID}" \
    "workflowStepId=${WORKFLOW_STEP_ID}" \
    "index=0"
  assert_http_2xx "POST workflow-package/move (to the head of its own step)"

  api_get workflow/board "workflowId=${WORKFLOW_ID}"
  assert_http_2xx "GET workflow/board (after renumbering move)"
  assert_result_has "moved package leads its step" \
    "(.workflowSteps[] | select(.id == \"${WORKFLOW_STEP_ID}\") | .workflowPackages[0].id) == \"${renumber_ids[2]}\""
  assert_result_has "step positions are a gap-free 1000 sequence" \
    "(.workflowSteps[] | select(.id == \"${WORKFLOW_STEP_ID}\") | [.workflowPackages[].position]) as \$p
     | \$p == ([range(0; \$p | length)] | map((. + 1) * 1000))"
else
  test_skip "POST workflow-package/move (renumbering)" "could not create three packages"
fi

# Submitting is intercepted even on a publish step, publishing is not. The temporary workflow has a single publish step
# with its own id, because package creation looks a step up by id across all workflows of the site.
if fixtures_create_temp_workflow "${TEST_PREFIX} guard"; then
  guard_workflow_id="${FIX_TEMP_WORKFLOW_ID}"
  guard_step_id="crafterwf-guard-${RANDOM}${RANDOM}"
  api_post_json admin/workflow/save \
    "$(jq -nc --arg sid "${SITE_ID}" --arg wid "${guard_workflow_id}" --arg stid "${guard_step_id}" \
      '{siteId:$sid, workflowId:$wid, workflow:{name:"guard", allowUiBypass:false},
        steps:[{id:$stid, name:"Guard publish", allowAddPackage:true, isTerminal:true, actionType:"publish_live"}]}')"
  assert_http_2xx "POST admin/workflow/save (publish step only)"

  # The step action fails for lack of content, so the package stays on the publish step.
  api_post workflow-package/create \
    "workflowStepId=${guard_step_id}" \
    "title=${TEST_PREFIX} guard" \
    "description=created by curl tests"
  assert_http_2xx "POST workflow-package/create (on publish step)"
  guard_package_id="$(api_result_json | jq -r '.id // .workflowPackage.id // empty')"

  api_post workflow-package/attach-content \
    "workflowPackageId=${guard_package_id}" \
    "contentPath=${TEST_CONTENT_PATH}" \
    "displayName=Curl guard content"
  assert_http_2xx "POST workflow-package/attach-content (on publish step)"

  api_get workflow-bypass/check "contentPaths=${TEST_CONTENT_PATH}" "action=request_publish"
  assert_http_2xx "GET workflow-bypass/check (request_publish on publish step)"
  assert_result_has "submitting on the publish step is a violation" \
    "any(.violations[]; .packageId == \"${guard_package_id}\")"
  assert_result_has "submit violation says the content belongs to a workflow" \
    "any(.violations[]; .packageId == \"${guard_package_id}\" and (.warningMessage | test(\"belongs to a workflow\")))"

  api_get workflow-bypass/check "contentPaths=${TEST_CONTENT_PATH}" "action=publish"
  assert_http_2xx "GET workflow-bypass/check (publish on publish step)"
  assert_result_has "publishing on the publish step is no violation" \
    "all(.violations[]; .packageId != \"${guard_package_id}\")"

  if [[ -n "${guard_package_id}" ]]; then
    api_post workflow-package/archive "workflowPackageId=${guard_package_id}"
  fi
  fixtures_delete_temp_workflow
  FIX_TEMP_WORKFLOW_ID=""
  export FIX_TEMP_WORKFLOW_ID
fi
