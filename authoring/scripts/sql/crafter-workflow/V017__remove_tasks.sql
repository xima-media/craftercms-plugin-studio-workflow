-- Reference DDL for crafter-workflow schema V017 (applied by SchemaMigrator.groovy)
-- Removes the tasks. A notification about a task linked to a package carries the package as target, so it is
-- recognized by the fixed title the task notifications used.

DROP TABLE IF EXISTS `crafter-workflow`.wf_task;

DELETE FROM `crafter-workflow`.wf_audit_log WHERE target_type = 'task';

DELETE FROM `crafter-workflow`.wf_notification
  WHERE target_type = 'task'
     OR title IN ('Task assigned to you', 'Task updated', 'Task completed', 'Task reopened', 'Task archived',
                  'Task restored');
