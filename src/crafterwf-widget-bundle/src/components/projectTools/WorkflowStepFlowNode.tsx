import * as React from 'react';
import { memo } from 'react';
import { type NodeProps } from '@xyflow/react';
import { Chip, Typography, useTheme } from '@mui/material';
import { defineMessages, useIntl } from 'react-intl';

import { resolveStepColor } from '../../colors';
import { getStepActionLabel, hasStepAction } from '../../stepActions';
import { Position, WorkflowFlowHandle } from './workflowFlowHandle';

export interface WorkflowStepFlowNodeData extends Record<string, unknown> {
  label: string;
  color: string;
  allowAddPackage: boolean;
  selected: boolean;
  actionType?: string;
  hasResponsibleRoles: boolean;
  hasContentRules: boolean;
}

export const WORKFLOW_STEP_NODE_WIDTH = 340;
export const WORKFLOW_STEP_NODE_HEIGHT = 140;

const messages = defineMessages({
  allowAddPackage: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepFlowNode.allowAddPackage',
    defaultMessage: '+ Package'
  },
  responsibleRoles: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepFlowNode.responsibleRoles',
    defaultMessage: 'Responsible roles'
  },
  contentRules: {
    id: 'de.xima.craftercms.plugin.crafterwf.workflowStepFlowNode.contentRules',
    defaultMessage: 'Content rules'
  }
});

/**
 * React Flow node for one workflow step in the editor canvas, showing its name, color, action and the chips for
 * package creation and configured rules.
 *
 * @param props the React Flow node props, whose `data` is a {@link WorkflowStepFlowNodeData}.
 * @returns the node with its connection handles, highlighted while selected on the canvas or in the editor.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const WorkflowStepFlowNode = ({ data, selected }: NodeProps) => {
  const theme = useTheme();
  const { formatMessage } = useIntl();
  const stepData = data as WorkflowStepFlowNodeData;
  const stepColor = resolveStepColor(stepData.color);
  const isSelected = selected || stepData.selected;
  const frameColor = isSelected ? theme.palette.primary.main : theme.palette.divider;
  const actionLabel = hasStepAction(stepData.actionType)
    ? getStepActionLabel(stepData.actionType, formatMessage)
    : null;

  const handleStyle: React.CSSProperties = {
    width: 20,
    height: 20,
    border: `3px solid ${theme.palette.background.paper}`,
    background: theme.palette.primary.main,
    boxShadow: theme.shadows[2]
  };

  return (
    <>
      <WorkflowFlowHandle type="target" position={Position.Left} id="target" style={handleStyle} />
      <div
        className="crafterwf-workflow-step-node"
        style={{
          width: WORKFLOW_STEP_NODE_WIDTH,
          minHeight: WORKFLOW_STEP_NODE_HEIGHT,
          boxSizing: 'border-box',
          borderRadius: 12,
          // Per-side colors only: `border` and `borderColor` are shorthands, changing one on selection resets the top edge.
          borderStyle: 'solid',
          borderWidth: 3,
          borderTopWidth: 8,
          borderTopColor: stepColor,
          borderRightColor: frameColor,
          borderBottomColor: frameColor,
          borderLeftColor: frameColor,
          background: theme.palette.background.paper,
          color: theme.palette.text.primary,
          opacity: 1,
          boxShadow: theme.shadows[3],
          padding: '16px 18px',
          cursor: 'grab',
          position: 'relative',
          zIndex: 1
        }}
      >
        <Typography variant="h6" fontWeight={700} sx={{ fontSize: '1.15rem', lineHeight: 1.3, pr: 1 }}>
          {stepData.label}
        </Typography>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
          {stepData.allowAddPackage ? (
            <Chip
              label={formatMessage(messages.allowAddPackage)}
              size="medium"
              sx={{ height: 28, fontSize: '0.8rem' }}
            />
          ) : null}
          {actionLabel ? (
            <Chip
              label={actionLabel}
              size="medium"
              color="primary"
              variant="outlined"
              sx={{ height: 28, fontSize: '0.8rem' }}
            />
          ) : null}
          {stepData.hasResponsibleRoles ? (
            <Chip
              label={formatMessage(messages.responsibleRoles)}
              size="medium"
              variant="outlined"
              sx={{ height: 28, fontSize: '0.8rem' }}
            />
          ) : null}
          {stepData.hasContentRules ? (
            <Chip
              label={formatMessage(messages.contentRules)}
              size="medium"
              variant="outlined"
              sx={{ height: 28, fontSize: '0.8rem' }}
            />
          ) : null}
        </div>
      </div>
      <WorkflowFlowHandle type="source" position={Position.Right} id="source" style={handleStyle} />
    </>
  );
};

export default memo(WorkflowStepFlowNode);
