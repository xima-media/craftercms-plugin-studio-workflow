#!/usr/bin/env bash
# shellcheck shell=bash

test_suite_begin "Mutations — package builder"

# Own name so this fixture is told apart from the admin suite's, and short: wf_workflow_package.workflow_id
# is CHAR(36), so a longer workflow slug cannot hold packages.
fixtures_create_temp_workflow "${TEST_PREFIX} pb" || return 0

api_get admin/workflow/get "workflowId=${FIX_TEMP_WORKFLOW_ID}"
assert_http_2xx "GET admin/workflow/get (package builder fixture)"

pb_step_id="$(api_result_json | jq -r '.steps[0].id // empty')"
steps_json="$(api_result_json | jq -c '.steps')"
workflow_json="$(api_result_json | jq -c '.workflow')"
if [[ -z "${pb_step_id}" ]]; then
  test_fail "package builder fixture has a step" "temp workflow came without steps"
  return 0
fi

pb_prefix="${TEST_PREFIX} builder:"
# Anchored on the test path, so the RLIKE filter of the listing is exercised rather than a match-all rule.
pb_regex="^$(printf '%s' "${TEST_CONTENT_PATH}" | sed 's/[][\\.^$*+?(){}|]/\\&/g')$"
pb_json="$(jq -nc --arg step "${pb_step_id}" --arg prefix "${pb_prefix}" --arg regex "${pb_regex}" \
  '{stepId:$step, titlePrefix:$prefix, contentTypeFilters:[{contentType:"", pathRegex:$regex}], assetFilters:[]}')"

api_post_json admin/workflow/save \
  "$(jq -nc --arg sid "${SITE_ID}" --arg wid "${FIX_TEMP_WORKFLOW_ID}" --argjson wf "${workflow_json}" \
    --argjson steps "${steps_json}" --argjson pb "${pb_json}" \
    '{siteId:$sid, workflowId:$wid, workflow:$wf, steps:$steps, packageBuilder:$pb}')"
assert_http_2xx "POST admin/workflow/save (with package builder)"

api_get admin/workflow/get "workflowId=${FIX_TEMP_WORKFLOW_ID}"
assert_http_2xx "GET admin/workflow/get (after package builder save)"
assert_result_has "saved package builder keeps its target step" \
  "(.packageBuilder.stepId) == \"${pb_step_id}\""
assert_result_has "saved package builder keeps its title prefix" \
  "(.packageBuilder.titlePrefix) == \"${pb_prefix}\""
assert_result_has "saved package builder keeps one filter" '(.packageBuilder.contentTypeFilters | length) == 1'
assert_result_has "saved package builder keeps an empty static asset list" \
  '(.packageBuilder.assetFilters | length) == 0'

api_get package-builder/content
assert_http_2xx "GET package-builder/content (configured)"
assert_result_field "content reports the configuration" '.configured' 'true'

api_post_json package-builder/create \
  "$(jq -nc --arg sid "${SITE_ID}" --arg path "${TEST_CONTENT_PATH}" \
    --arg missing "/site/website/${TEST_RUN_ID}-not-configured.xml" \
    '{siteId:$sid, title:"from curl tests", description:"created by curl tests",
      localDate:"2026-01-15", contentPaths:[$path, $missing]}')"
assert_http_2xx "POST package-builder/create"
assert_result_has "create reports skipped paths" '(.skippedPaths | type) == "array"'
assert_result_has "create packages the path into the configured workflow" \
  "[.packages[] | select(.workflowId == \"${FIX_TEMP_WORKFLOW_ID}\")] | length == 1"
assert_result_has "created package lands in the configured step" \
  "(.packages[] | select(.workflowId == \"${FIX_TEMP_WORKFLOW_ID}\") | .workflowStepId) == \"${pb_step_id}\""
assert_result_has "created package carries the configured prefix" \
  "(.packages[] | select(.workflowId == \"${FIX_TEMP_WORKFLOW_ID}\") | .title) | startswith(\"${pb_prefix}\")"
assert_result_has "created package holds the selected path" \
  "(.packages[] | select(.workflowId == \"${FIX_TEMP_WORKFLOW_ID}\") | .attachedCount) == 1"

created_package_ids="$(api_result_json | jq -r '.packages[].workflowPackageId')"

# Content in an active package of the caller drops out of the listing until that package is gone.
api_get package-builder/content "pageSize=200"
assert_http_2xx "GET package-builder/content (after create)"
assert_result_has "packaged content is hidden from the caller" \
  "[.entries[].path] | index(\"${TEST_CONTENT_PATH}\") == null"

# A selection can match other workflows of the site too, so every created package is archived again.
for created_id in ${created_package_ids}; do
  api_post workflow-package/archive "workflowPackageId=${created_id}"
  assert_http_2xx "POST workflow-package/archive (package builder package)"
done

# Archiving the package brings the content back, as long as it is still unpublished.
api_get package-builder/content "pageSize=200"
assert_http_2xx "GET package-builder/content (after archive)"
listed_again="$(api_result_json | jq -r "[.entries[].path] | index(\"${TEST_CONTENT_PATH}\") // empty")"

# An attachment may carry a page as its folder instead of its index document, and the listing must see both.
if [[ -z "${listed_again}" ]]; then
  test_skip "package builder matches the folder spelling of a page" \
    "${TEST_CONTENT_PATH} is not listed (published, or in another package)"
elif [[ "${TEST_CONTENT_PATH}" != */index.xml ]]; then
  test_skip "package builder matches the folder spelling of a page" "TEST_CONTENT_PATH is not an index document"
else
  folder_path="${TEST_CONTENT_PATH%/index.xml}"
  if fixtures_create_package "${TEST_PREFIX} folder spelling"; then
    api_post workflow-package/attach-content \
      "workflowPackageId=${FIX_PACKAGE_ID}" \
      "contentPath=${folder_path}" \
      "displayName=${TEST_PREFIX} folder spelling"
    assert_http_2xx "POST workflow-package/attach-content (folder spelling)"

    api_get package-builder/content "pageSize=200"
    assert_result_has "package builder matches the folder spelling of a page" \
      "[.entries[].path] | index(\"${TEST_CONTENT_PATH}\") == null"

    fixtures_archive_package
    FIX_PACKAGE_ID=""
    export FIX_PACKAGE_ID
  fi
fi


# A content type rule reaches content under /site/, which is what the prefix in the rule group bounds it to.
typed_rule_json="$(jq -nc --arg step "${pb_step_id}" --arg prefix "${pb_prefix}" \
  '{stepId:$step, titlePrefix:$prefix, contentTypeFilters:[{contentType:"", pathRegex:""}], assetFilters:[]}')"
api_post_json admin/workflow/save \
  "$(jq -nc --arg sid "${SITE_ID}" --arg wid "${FIX_TEMP_WORKFLOW_ID}" --argjson wf "${workflow_json}" \
    --argjson steps "${steps_json}" --argjson pb "${typed_rule_json}" \
    '{siteId:$sid, workflowId:$wid, workflow:$wf, steps:$steps, packageBuilder:$pb}')"
assert_http_2xx "POST admin/workflow/save (content rule without a path regex)"

api_get package-builder/content "pageSize=200"
assert_http_2xx "GET package-builder/content (content rule)"
content_count="$(api_result_json | jq -r '.entries | length')"
if [[ "${content_count}" -gt 0 ]]; then
  assert_result_has "a content rule lists content under /site/ only" \
    '[.entries[].path] | all(startswith("/site/"))'
  assert_result_has "a content rule lists no content type definition" \
    '[.entries[].path] | all(startswith("/config/studio/content-types/") | not)'
else
  test_skip "a content rule lists content under /site/ only" \
    "no unpublished content of this user outside its own packages"
fi

# A content rule reaches the level descriptor too, because the rule is bounded by path and not by system type.
level_descriptor_path="${TEST_LEVEL_DESCRIPTOR_PATH:-/site/website/crafter-level-descriptor.level.xml}"
ld_status="$(curl --silent --output /dev/null --write-out '%{http_code}' \
  --header "Authorization: Bearer ${CRAFTER_STUDIO_TOKEN}" \
  "${STUDIO_URL%/}/studio/api/2/content/item_by_path?siteId=${SITE_ID}&path=${level_descriptor_path}")"
if [[ "${ld_status}" != "200" ]]; then
  test_skip "a content rule takes the level descriptor" "${level_descriptor_path} does not exist in this site"
else
  api_post_json package-builder/create \
    "$(jq -nc --arg sid "${SITE_ID}" --arg path "${level_descriptor_path}" \
      '{siteId:$sid, title:"level descriptor", description:"created by curl tests",
        localDate:"2026-01-15", contentPaths:[$path]}')"
  assert_http_2xx "POST package-builder/create (level descriptor)"
  assert_result_has "a content rule takes the level descriptor" \
    "(.skippedPaths | index(\"${level_descriptor_path}\")) == null"
  for ld_package_id in $(api_result_json | jq -r '.packages[].workflowPackageId'); do
    api_post workflow-package/archive "workflowPackageId=${ld_package_id}"
  done
fi

# A static asset rule without a category takes every uploaded file, with one only the matching MIME type.
save_package_builder() {
  api_post_json admin/workflow/save \
    "$(jq -nc --arg sid "${SITE_ID}" --arg wid "${FIX_TEMP_WORKFLOW_ID}" --argjson wf "${workflow_json}" \
      --argjson steps "${steps_json}" --argjson pb "$1" \
      '{siteId:$sid, workflowId:$wid, workflow:$wf, steps:$steps, packageBuilder:$pb}')"
}

any_asset_json="$(jq -nc --arg step "${pb_step_id}" --arg prefix "${pb_prefix}" \
  '{stepId:$step, titlePrefix:$prefix, contentTypeFilters:[], assetFilters:[{category:"", pathRegex:""}]}')"
save_package_builder "${any_asset_json}"
assert_http_2xx "POST admin/workflow/save (any static asset)"

# The listing bundles across every configured workflow of the site, so the assertions look at the assets among
# the entries rather than at the entries as a whole: other workflows contribute content of their own.
api_get package-builder/content "pageSize=200"
assert_http_2xx "GET package-builder/content (any static asset)"
asset_count="$(api_result_json | jq -r '[.entries[] | select(.systemType == "asset")] | length')"
asset_mime="$(api_result_json | jq -r '[.entries[] | select(.systemType == "asset")][0].mimeType // empty')"
if [[ "${asset_count}" -gt 0 ]]; then
  # "Any static asset" is the union of the four categories, so no script, stylesheet or template comes along.
  assert_result_has "a static asset rule lists no code" \
    '[.entries[] | select(.systemType == "asset") | .mimeType]
     | all(startswith("image/") or startswith("video/") or startswith("audio/") or startswith("application/"))'
else
  test_skip "a static asset rule lists no code" "no unpublished asset of this user"
fi

image_asset_json="$(jq -nc --arg step "${pb_step_id}" --arg prefix "${pb_prefix}" \
  '{stepId:$step, titlePrefix:$prefix, contentTypeFilters:[], assetFilters:[{category:"image", pathRegex:""}]}')"
save_package_builder "${image_asset_json}"
assert_http_2xx "POST admin/workflow/save (image assets)"

api_get package-builder/content "pageSize=200"
assert_http_2xx "GET package-builder/content (image assets)"
if [[ "${asset_count}" -gt 0 ]]; then
  assert_result_has "a category narrows a static asset rule to its MIME type" \
    '[.entries[] | select(.systemType == "asset") | .mimeType] | all(startswith("image/"))'
else
  test_skip "a category narrows a static asset rule to its MIME type" "no unpublished asset of this user"
fi
if [[ -n "${asset_mime}" && "${asset_mime}" != image/* ]]; then
  assert_result_has "a non-image asset drops out of an image rule" \
    "[.entries[] | select(.systemType == \"asset\") | .mimeType] | all(. != \"${asset_mime}\")"
else
  test_skip "a non-image asset drops out of an image rule" "no non-image asset of this user is unpublished"
fi

# An unknown category is refused rather than silently matching nothing.
bad_category_json="$(jq -nc --arg step "${pb_step_id}" --arg prefix "${pb_prefix}" \
  '{stepId:$step, titlePrefix:$prefix, contentTypeFilters:[], assetFilters:[{category:"ms-excel", pathRegex:""}]}')"
save_package_builder "${bad_category_json}"
if [[ ! "${LAST_HTTP_STATUS}" =~ ^2 ]]; then
  test_pass "POST admin/workflow/save rejects a category that no longer exists"
else
  test_fail "POST admin/workflow/save rejects a category that no longer exists" "got HTTP ${LAST_HTTP_STATUS}"
fi

api_delete admin/workflow/delete "workflowId=${FIX_TEMP_WORKFLOW_ID}"
assert_http_2xx "DELETE admin/workflow/delete (package builder fixture)"
FIX_TEMP_WORKFLOW_ID=""
export FIX_TEMP_WORKFLOW_ID
