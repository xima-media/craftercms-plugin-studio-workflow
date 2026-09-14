#!/usr/bin/env bash
# shellcheck shell=bash

test_suite_begin "Read — package builder"

api_get package-builder/content "page=1" "pageSize=5"
assert_http_2xx "GET package-builder/content"
assert_result_has "content says whether the package builder is configured" 'has("configured")'
assert_result_has "content has entries array" '(.entries | type) == "array"'
assert_result_has "content has paging fields" \
  'has("total") and has("page") and has("pageSize") and has("totalPages") and has("hasNextPage")'
assert_result_field "content honours pageSize" '.pageSize' '5'

# itemType narrows the query itself, so the entries, the total and the paging fields all follow the filter.
api_get package-builder/content "pageSize=200"
assert_http_2xx "GET package-builder/content (unfiltered)"
unfiltered_total="$(api_result_json | jq -r '.total // 0')"

api_get package-builder/content "pageSize=200" "itemType=asset"
assert_http_2xx "GET package-builder/content (itemType=asset)"
assert_result_has "itemType=asset lists assets only" '[.entries[].systemType] | all(. == "asset")'
asset_total="$(api_result_json | jq -r '.total // 0')"

api_get package-builder/content "pageSize=200" "itemType=page,component,levelDescriptor,taxonomy"
assert_http_2xx "GET package-builder/content (itemType items)"
assert_result_has "itemType items excludes assets" '[.entries[].systemType] | any(. == "asset") | not'
item_total="$(api_result_json | jq -r '.total // 0')"

# Both groups are subsets of the same listing, so together they can never count more than it holds.
if (( asset_total + item_total <= unfiltered_total )); then
  test_pass "itemType narrows the total as well as the entries"
else
  test_fail "itemType narrows the total as well as the entries" \
    "assets ${asset_total} plus items ${item_total} exceed the unfiltered ${unfiltered_total}"
fi

api_get package-builder/content "pageSize=200" "itemType=notASystemType"
assert_http_2xx "GET package-builder/content (unknown itemType)"
assert_result_field "an unknown itemType lists nothing" '.total' '0'



# Content sitting in an active package of the caller must not be listed: what has been submitted stays hidden
# until that package is published or archived. Packages of other users hide nothing.
me_username="$(curl -s -H "Authorization: Bearer ${CRAFTER_STUDIO_TOKEN}" \
  "${STUDIO_URL%/}/studio/api/2/users/me" | jq -r '.authenticatedUser.username // .user.username // empty')"
api_get workflow/board "workflowId=${WORKFLOW_ID}"
own_package_id=""
if [[ "${LAST_HTTP_STATUS}" =~ ^2 && -n "${me_username}" ]]; then
  own_package_id="$(api_result_json | jq -r --arg me "${me_username}" '
    [.workflowSteps[].workflowPackages[]?
     | select(.createdByUsername == $me and (.attachmentCount // 0) > 0) | .id] | .[0] // empty
  ')"
fi

if [[ -z "${own_package_id}" ]]; then
  test_skip "own packaged content is hidden from the listing" \
    "no active package of this user holds content"
else
  api_get workflow-package/get "workflowPackageId=${own_package_id}"
  packaged_variants=""
  for ref_path in $(api_result_json | jq -r '.contentRefs[]?.contentPath // empty'); do
    # Same variants as WorkflowPackageAttachmentDao.expandContentPathVariants: a page reaches the attachments
    # either as its index document or as the folder holding it.
    packaged_variants+="${ref_path}|"
    case "${ref_path}" in
      */index.xml) packaged_variants+="${ref_path%/index.xml}|" ;;
      *.*) ;;
      *) packaged_variants+="${ref_path}/index.xml|" ;;
    esac
  done

  if [[ -z "${packaged_variants}" ]]; then
    test_skip "own packaged content is hidden from the listing" "the package holds no content"
  else
    api_get package-builder/content "pageSize=200"
    assert_http_2xx "GET package-builder/content (own packaged content)"
    assert_result_has "own packaged content is hidden from the listing" \
      "[.entries[].path] as \$listed
       | (\"${packaged_variants%|}\" | split(\"|\")) as \$packaged
       | any(\$listed[]; . as \$p | \$packaged | index(\$p) != null) | not"
  fi
fi
