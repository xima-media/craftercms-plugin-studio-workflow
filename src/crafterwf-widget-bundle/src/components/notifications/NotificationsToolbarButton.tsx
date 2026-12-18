import * as React from 'react';
import { useCallback, useEffect, useState } from 'react';

import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded';
import { IconButton, Tooltip } from '@mui/material';
import { useDispatch } from 'react-redux';
import { defineMessages } from 'react-intl';

import useActiveSiteId from '@craftercms/studio-ui/hooks/useActiveSiteId';

import { getUnreadNotificationCount, NOTIFICATIONS_UPDATED_EVENT } from '../../api/notificationApi';
import { isPluginApiError } from '../../api/pluginApi';
import { useWidgetTitle } from '../../i18n/useWidgetTitle';
import { buildOpenIcePanelAction } from '../../utils/studioPreview';
import { ToolbarIconBadge } from '../../utils/toolbarBadge';

const NOTIFICATIONS_PANEL_WIDGET_ID = 'de.xima.craftercms.plugin.crafterwf.notificationsPanel';

const messages = defineMessages({
  title: {
    id: 'de.xima.craftercms.plugin.crafterwf.notificationsToolbarButton.title',
    defaultMessage: 'Notifications'
  }
});

/**
 * Toolbar button that opens the notifications panel and badges the unread count, refreshed every 30 seconds and
 * whenever the plugin announces a notification change. Without an up-to-date workflow database it shows no count and
 * stops refreshing until Studio is reloaded.
 *
 * @param props widget configuration from `ui.xml`, whose `title` labels the button, everything is passed on to the icon button.
 * @return the badged button.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
export function NotificationsToolbarButton(props: Record<string, unknown>) {
  const dispatch = useDispatch();
  const siteId = useActiveSiteId();
  const title = useWidgetTitle(props.title, messages.title);
  const [unreadCount, setUnreadCount] = useState(0);
  const [schemaNotReady, setSchemaNotReady] = useState(false);

  const refreshUnreadCount = useCallback(() => {
    if (!siteId) {
      setUnreadCount(0);
      return;
    }
    getUnreadNotificationCount(siteId).subscribe({
      next(result) {
        setUnreadCount(result.unreadCount ?? 0);
      },
      error(e) {
        // Every further call would fail the same way until an administrator updates the schema.
        if (isPluginApiError(e) && e.code === 'SCHEMA_NOT_READY') {
          setSchemaNotReady(true);
          setUnreadCount(0);
          return;
        }
        console.error(e);
      }
    });
  }, [siteId]);

  useEffect(() => {
    if (schemaNotReady) {
      return undefined;
    }
    refreshUnreadCount();
    const intervalId = window.setInterval(refreshUnreadCount, 30000);
    const handleUpdated = () => refreshUnreadCount();
    window.addEventListener(NOTIFICATIONS_UPDATED_EVENT, handleUpdated);
    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener(NOTIFICATIONS_UPDATED_EVENT, handleUpdated);
    };
  }, [refreshUnreadCount, schemaNotReady]);

  const openNotificationsPanel = () => {
    dispatch(buildOpenIcePanelAction(title, NOTIFICATIONS_PANEL_WIDGET_ID, siteId ?? undefined) as never);
    refreshUnreadCount();
  };

  return (
    <Tooltip title={title}>
      <span>
        <IconButton aria-label={title} size="large" {...props} onClick={openNotificationsPanel}>
          <ToolbarIconBadge count={unreadCount} overdueCount={0} color="error">
            <NotificationsNoneRoundedIcon />
          </ToolbarIconBadge>
        </IconButton>
      </span>
    </Tooltip>
  );
}

export default NotificationsToolbarButton;
