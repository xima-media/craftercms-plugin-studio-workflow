import * as React from 'react';
import { useCallback, useEffect, useState } from 'react';

import InventoryRoundedIcon from '@mui/icons-material/InventoryRounded';
import { IconButton, Tooltip } from '@mui/material';
import { useDispatch } from 'react-redux';
import { defineMessages } from 'react-intl';

import useActiveSiteId from '@craftercms/studio-ui/hooks/useActiveSiteId';

import { getOpenTaskCount, TASKS_UPDATED_EVENT } from '../../api/taskApi';
import { useWidgetTitle } from '../../i18n/useWidgetTitle';
import { buildOpenIcePanelAction } from '../../utils/studioPreview';
import { ToolbarIconBadge } from '../../utils/toolbarBadge';

const TASKS_PANEL_WIDGET_ID = 'org.rd.plugin.crafterwf.tasksPanel';

const messages = defineMessages({
  title: {
    id: 'org.rd.plugin.crafterwf.tasksToolbarButton.title',
    defaultMessage: 'Tasks'
  }
});

/**
 * Preview toolbar button that opens the tasks panel and shows the number of open and overdue tasks, refreshed every 30
 * seconds and whenever tasks change.
 *
 * @param props the widget configuration from `ui.xml`, of which only an optional `title` is read.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
export function TasksToolbarButton(props: Record<string, unknown>) {
  const dispatch = useDispatch();
  const siteId = useActiveSiteId();
  const title = useWidgetTitle(props.title, messages.title);
  const [openCount, setOpenCount] = useState(0);
  const [overdueCount, setOverdueCount] = useState(0);

  const refreshOpenCount = useCallback(() => {
    if (!siteId) {
      setOpenCount(0);
      setOverdueCount(0);
      return;
    }
    getOpenTaskCount(siteId).subscribe({
      next(response) {
        setOpenCount(response.response?.result?.openCount ?? 0);
        setOverdueCount(response.response?.result?.overdueCount ?? 0);
      },
      error(e) {
        console.error(e);
      }
    });
  }, [siteId]);

  useEffect(() => {
    refreshOpenCount();
    const intervalId = window.setInterval(refreshOpenCount, 30000);
    const handleUpdated = () => refreshOpenCount();
    window.addEventListener(TASKS_UPDATED_EVENT, handleUpdated);
    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener(TASKS_UPDATED_EVENT, handleUpdated);
    };
  }, [refreshOpenCount]);

  const openTasksPanel = () => {
    dispatch(buildOpenIcePanelAction(title, TASKS_PANEL_WIDGET_ID, siteId ?? undefined) as never);
    refreshOpenCount();
  };

  return (
    <Tooltip title={title}>
      <span>
        <IconButton aria-label={title} size="large" {...props} onClick={openTasksPanel}>
          <ToolbarIconBadge
            count={openCount}
            overdueCount={overdueCount}
            color={overdueCount > 0 ? 'error' : 'primary'}
          >
            <InventoryRoundedIcon />
          </ToolbarIconBadge>
        </IconButton>
      </span>
    </Tooltip>
  );
}

export default TasksToolbarButton;
