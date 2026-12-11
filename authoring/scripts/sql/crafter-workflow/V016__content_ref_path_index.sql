-- Reference DDL for crafter-workflow schema V016 (applied by SchemaMigrator.groovy)
-- Lets lookups of packages by content path use an index: both existing indexes of the table start with the
-- package id, so a path lookup would otherwise scan the whole table.

CREATE INDEX idx_content_ref_site_path
  ON `crafter-workflow`.wf_workflow_package_content_ref (site_id, content_path(255));
