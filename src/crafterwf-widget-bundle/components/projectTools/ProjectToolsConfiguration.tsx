import * as React from 'react';
import { useCallback, useEffect, useState, SyntheticEvent } from 'react';

import { Box, Tab, Tabs, Typography } from '@mui/material';
import { defineMessages, useIntl } from 'react-intl';

import { ApiResponse, ApiResponseErrorState } from '@craftercms/studio-ui';
import useActiveSiteId from '@craftercms/studio-ui/hooks/useActiveSiteId';
import { getSchemaStatus } from '../../api/adminApi';
import GeneralTab from './GeneralTab';
import WorkflowsTab from './WorkflowsTab';
import AuditLogTab from './AuditLogTab';
import { studioConfigMessages } from '../../i18n/studioConfigMessages';
import { commonMessages } from '../../i18n/commonMessages';

const messages = defineMessages({
  workflowsTab: {
    id: 'de.xima.craftercms.plugin.crafterwf.projectToolsConfiguration.workflowsTab',
    defaultMessage: 'Workflows'
  },
  auditLogTab: {
    id: 'de.xima.craftercms.plugin.crafterwf.projectToolsConfiguration.auditLogTab',
    defaultMessage: 'Audit Log'
  },
  adminTab: {
    id: 'de.xima.craftercms.plugin.crafterwf.projectToolsConfiguration.adminTab',
    defaultMessage: 'Admin'
  }
});

export interface ProjectToolsConfigurationProps {
  onMinimize?: () => void;
  onMaximize?: () => void;
  mountMode?: string;
  embedded?: boolean;
}

type ProjectToolsTab = 'workflows' | 'audit' | 'admin';

function useInlineProjectToolsShell(props: ProjectToolsConfigurationProps): boolean {
  return typeof props.onMinimize === 'function' || props.mountMode === 'page';
}

function ProjectToolsConfigurationPanel() {
  const siteId = useActiveSiteId();
  const { formatMessage } = useIntl();
  const [tab, setTab] = useState<ProjectToolsTab>('workflows');
  const [schemaReady, setSchemaReady] = useState(false);
  const [error, setError] = useState<ApiResponse>();

  useEffect(() => {
    if (!siteId) {
      return;
    }
    setError(undefined);
    const sub = getSchemaStatus(siteId).subscribe({
      next: (response) => {
        const installed = !!response.response.result?.installed;
        setSchemaReady(installed);
        if (!installed) {
          setTab('admin');
        }
      },
      error(e) {
        console.error(e);
        setError(
          e.response?.response ??
            ({ code: '?', message: formatMessage(commonMessages.workflowDatabaseStatusReadFailed) } as ApiResponse)
        );
      }
    });

    return () => sub.unsubscribe();
  }, [siteId]);

  const handleTabChange = (_: SyntheticEvent, value: ProjectToolsTab) => {
    setTab(value);
  };

  // The admin tab stays put once the schema is ready; it is the place for administration to grow.
  const handleSchemaReady = useCallback(() => {
    setSchemaReady(true);
  }, []);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0,
        flex: 1,
        height: '100%'
      }}
    >
      <Box sx={{ flexShrink: 0, px: 2, pt: 1.5, borderBottom: 1, borderColor: 'divider' }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          {formatMessage(studioConfigMessages.projectToolsTitle)}
        </Typography>
        <Tabs value={tab} onChange={handleTabChange} variant="scrollable" scrollButtons="auto">
          <Tab label={formatMessage(messages.workflowsTab)} value="workflows" disabled={!schemaReady} />
          <Tab label={formatMessage(messages.auditLogTab)} value="audit" disabled={!schemaReady} />
          <Tab label={formatMessage(messages.adminTab)} value="admin" />
        </Tabs>
      </Box>

      <Box sx={{ flex: 1, minHeight: 0, overflow: 'auto' }}>
        {error && (
          <Box sx={{ px: 2, pt: 2 }}>
            <ApiResponseErrorState error={error} />
          </Box>
        )}
        {tab === 'admin' && <GeneralTab onSchemaReady={handleSchemaReady} />}
        {tab === 'workflows' && <WorkflowsTab schemaReady={schemaReady} />}
        {tab === 'audit' && <AuditLogTab schemaReady={schemaReady} />}
      </Box>
    </Box>
  );
}

/**
 * Project Tools panel for Crafter Workflow with the Workflows, Audit Log and Admin tabs, rendered inline when Studio
 * mounts it in its Project Tools shell and with its own padding otherwise.
 *
 * @param props the props Studio passes to a Project Tools widget, of which `onMinimize` and `mountMode` decide the
 *   inline rendering, see {@link ProjectToolsConfigurationProps}.
 * @return the panel.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
export default function ProjectToolsConfiguration(props: ProjectToolsConfigurationProps) {
  const inlineShell = useInlineProjectToolsShell(props);

  if (inlineShell) {
    return <ProjectToolsConfigurationPanel />;
  }

  return (
    <Box sx={{ p: 2 }}>
      <ProjectToolsConfigurationPanel />
    </Box>
  );
}
