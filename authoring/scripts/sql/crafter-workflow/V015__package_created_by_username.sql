-- Reference DDL for crafter-workflow schema V015 (applied by SchemaMigrator.groovy)
-- The migration additionally renumbers `position` per active step to gap-free multiples of 1000.

ALTER TABLE `crafter-workflow`.wf_workflow_package
  ADD COLUMN created_by_username VARCHAR(255) NULL;
