-- Reference DDL for crafter-workflow schema V020 (applied by SchemaMigrator.groovy)
-- Removes the audit entries and notifications of acknowledged workflow bypasses, which the plugin no longer records.

DELETE FROM `crafter-workflow`.wf_audit_log
WHERE operation IN ('workflow_bypass_acknowledged', 'workflow_bypass_action');

DELETE FROM `crafter-workflow`.wf_notification
WHERE title LIKE 'Workflow bypass:%';
