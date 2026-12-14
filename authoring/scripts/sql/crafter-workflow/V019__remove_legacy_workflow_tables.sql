-- Reference DDL for crafter-workflow schema V019 (applied by SchemaMigrator.groovy)
-- Removes the workflow and step tables, which predate the JSON workflow definitions.

DROP TABLE IF EXISTS `crafter-workflow`.wf_workflow_step;

DROP TABLE IF EXISTS `crafter-workflow`.wf_workflow;
