import * as React from 'react';
import { useCallback, useEffect, useState } from 'react';

import {
  Box,
  Button,
  Chip,
  CircularProgress,
  FormControlLabel,
  MenuItem,
  Stack,
  Switch,
  TextField,
  Typography
} from '@mui/material';
import { useDispatch } from 'react-redux';
import { defineMessages, useIntl } from 'react-intl';

import useActiveSiteId from '@craftercms/studio-ui/hooks/useActiveSiteId';

import useStudioItemPreview from '../../hooks/useStudioItemPreview';
import {
  archiveNotification,
  getNotificationPreferences,
  listNotifications,
  markNotificationsRead,
  NotificationPreferences,
  notifyNotificationsUpdated,
  resolveNotification,
  saveNotificationPreferences,
  WorkflowNotification
} from '../../api/notificationApi';
import { PluginApiError } from '../../api/pluginApi';
import { formatPluginApiError } from '../../api/pluginErrorMessages';
import {
  canOpenNotificationTarget,
  notificationTargetLinkLabel,
  notificationTargetTypeLabel,
  openNotificationTarget
} from '../../utils/notificationNavigation';
import { commonMessages } from '../../i18n/commonMessages';
import { showStudioErrorSnack } from '../../utils/showStudioErrorSnack';

const messages = defineMessages({
  emailDelivery: {
    id: 'de.xima.craftercms.plugin.crafterwf.notificationsPanel.emailDelivery',
    defaultMessage: 'Email delivery'
  },
  emailDeliveryDescription: {
    id: 'de.xima.craftercms.plugin.crafterwf.notificationsPanel.emailDeliveryDescription',
    defaultMessage:
      'Uses the same Crafter Studio SMTP settings as publish/review emails. Custom HTML messages for mentions.'
  },
  sendEmail: {
    id: 'de.xima.craftercms.plugin.crafterwf.notificationsPanel.sendEmail',
    defaultMessage: 'Send email for workflow notifications'
  },
  delivery: {
    id: 'de.xima.craftercms.plugin.crafterwf.notificationsPanel.delivery',
    defaultMessage: 'Delivery'
  },
  deliveryImmediate: {
    id: 'de.xima.craftercms.plugin.crafterwf.notificationsPanel.deliveryImmediate',
    defaultMessage: 'Immediate'
  },
  deliveryDailySummary: {
    id: 'de.xima.craftercms.plugin.crafterwf.notificationsPanel.deliveryDailySummary',
    defaultMessage: 'Daily summary (coming soon)'
  },
  summaryTime: {
    id: 'de.xima.craftercms.plugin.crafterwf.notificationsPanel.summaryTime',
    defaultMessage: 'Summary time'
  },
  summaryTimeHelper: {
    id: 'de.xima.craftercms.plugin.crafterwf.notificationsPanel.summaryTimeHelper',
    defaultMessage: 'Daily digest is not sent yet; immediate email is used until digest is implemented.'
  },
  saving: {
    id: 'de.xima.craftercms.plugin.crafterwf.notificationsPanel.saving',
    defaultMessage: 'Saving…'
  },
  saveEmailSettings: {
    id: 'de.xima.craftercms.plugin.crafterwf.notificationsPanel.saveEmailSettings',
    defaultMessage: 'Save email settings'
  },
  noNotifications: {
    id: 'de.xima.craftercms.plugin.crafterwf.notificationsPanel.noNotifications',
    defaultMessage: 'No notifications.'
  },
  openInInspectMode: {
    id: 'de.xima.craftercms.plugin.crafterwf.notificationsPanel.openInInspectMode',
    defaultMessage: 'Open in inspect mode'
  }
});

/**
 * Formats a notification's creation time as date and time in the given language.
 *
 * @param value ISO timestamp, may be empty
 * @param locale the user's Studio language
 * @return the formatted value, an empty string for no value, or the input unchanged when it does not parse
 */
function formatDate(value: string | null | undefined, locale: string): string {
  if (!value) {
    return '';
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toLocaleString(locale);
}

/**
 * ICE panel listing the current user's workflow notifications with resolve, archive and open-target actions, together
 * with the user's delivery settings for notification e-mails. It marks the listed unread notifications as read once
 * they are shown.
 *
 * @return the panel, showing load errors of the list and of the settings separately.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const NotificationsPanel = () => {
  const siteId = useActiveSiteId();
  const dispatch = useDispatch();
  const { previewPath, inspectPath } = useStudioItemPreview();
  const { formatMessage, locale } = useIntl();
  const [notifications, setNotifications] = useState<WorkflowNotification[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showArchived, setShowArchived] = useState(false);
  const [preferences, setPreferences] = useState<NotificationPreferences | null>(null);
  const [preferencesLoading, setPreferencesLoading] = useState(false);
  const [preferencesSaving, setPreferencesSaving] = useState(false);
  const [preferencesError, setPreferencesError] = useState<string | null>(null);

  const showNotificationError = (failure: PluginApiError) => {
    showStudioErrorSnack(formatPluginApiError(failure, formatMessage));
  };

  const loadPreferences = useCallback(() => {
    if (!siteId) {
      setPreferences(null);
      return;
    }
    setPreferencesLoading(true);
    setPreferencesError(null);
    getNotificationPreferences(siteId).subscribe({
      next(result) {
        setPreferences(result ?? null);
        setPreferencesLoading(false);
      },
      error(e: PluginApiError) {
        setPreferences(null);
        setPreferencesLoading(false);
        setPreferencesError(formatPluginApiError(e, formatMessage));
      }
    });
  }, [formatMessage, siteId]);

  const loadNotifications = useCallback(() => {
    if (!siteId) {
      setNotifications([]);
      return;
    }
    setLoading(true);
    setError(null);
    listNotifications(siteId, false, true, showArchived).subscribe({
      next(result) {
        const loaded = result.notifications ?? [];
        setNotifications(loaded);
        setLoading(false);
        const unreadIds = loaded.filter((notification) => !notification.read).map((notification) => notification.id);
        if (unreadIds.length === 0) {
          notifyNotificationsUpdated();
          return;
        }
        markNotificationsRead(siteId, unreadIds).subscribe({
          next() {
            setNotifications((current) =>
              current.map((notification) =>
                unreadIds.includes(notification.id) ? { ...notification, read: true } : notification
              )
            );
            notifyNotificationsUpdated();
          },
          error(e: PluginApiError) {
            showStudioErrorSnack(formatPluginApiError(e, formatMessage));
          }
        });
      },
      error(e: PluginApiError) {
        setError(formatPluginApiError(e, formatMessage));
        setNotifications([]);
        setLoading(false);
      }
    });
  }, [formatMessage, showArchived, siteId]);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  useEffect(() => {
    loadPreferences();
  }, [loadPreferences]);

  const handleSavePreferences = () => {
    if (!siteId || !preferences) {
      return;
    }
    setPreferencesSaving(true);
    setPreferencesError(null);
    saveNotificationPreferences(siteId, {
      deliveryMode: preferences.deliveryMode,
      summaryTime: preferences.summaryTime,
      emailEnabled: preferences.emailEnabled
    }).subscribe({
      next(result) {
        setPreferences(result ?? preferences);
        setPreferencesSaving(false);
      },
      error(e: PluginApiError) {
        setPreferencesSaving(false);
        setPreferencesError(formatPluginApiError(e, formatMessage));
      }
    });
  };

  const handleOpenTarget = (notification: WorkflowNotification) => {
    if (!canOpenNotificationTarget(notification)) {
      return;
    }
    openNotificationTarget(dispatch, siteId, notification, formatMessage, previewPath, inspectPath);
  };

  const handleResolve = (notificationId: string, resolved: boolean) => {
    resolveNotification(siteId, notificationId, resolved).subscribe({
      next() {
        loadNotifications();
      },
      error: showNotificationError
    });
  };

  const handleArchive = (notificationId: string, archived: boolean) => {
    archiveNotification(siteId, notificationId, archived).subscribe({
      next() {
        loadNotifications();
      },
      error: showNotificationError
    });
  };

  const listInitialLoading = loading && notifications.length === 0;

  return (
    <Stack spacing={1.5} sx={{ p: 2, minWidth: 0 }}>
      <Box
        sx={{
          p: 1.25,
          borderRadius: 1,
          bgcolor: 'background.paper',
          border: '1px solid',
          borderColor: 'divider'
        }}
      >
        <Typography variant="body2" fontWeight={600} sx={{ mb: 0.75 }}>
          {formatMessage(messages.emailDelivery)}
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
          {formatMessage(messages.emailDeliveryDescription)}
        </Typography>
        {preferencesLoading && !preferences ? (
          <CircularProgress size={20} />
        ) : preferences ? (
          <Stack spacing={1}>
            <FormControlLabel
              control={
                <Switch
                  size="small"
                  checked={preferences.emailEnabled}
                  onChange={(_, checked) =>
                    setPreferences((prev) => (prev ? { ...prev, emailEnabled: checked } : prev))
                  }
                />
              }
              label={formatMessage(messages.sendEmail)}
            />
            <TextField
              select
              size="small"
              fullWidth
              label={formatMessage(messages.delivery)}
              value={preferences.deliveryMode}
              disabled={!preferences.emailEnabled}
              onChange={(event) =>
                setPreferences((prev) =>
                  prev
                    ? {
                        ...prev,
                        deliveryMode: event.target.value as NotificationPreferences['deliveryMode']
                      }
                    : prev
                )
              }
            >
              <MenuItem value="immediate">{formatMessage(messages.deliveryImmediate)}</MenuItem>
              <MenuItem value="daily_summary">{formatMessage(messages.deliveryDailySummary)}</MenuItem>
            </TextField>
            {preferences.deliveryMode === 'daily_summary' && (
              <TextField
                size="small"
                fullWidth
                label={formatMessage(messages.summaryTime)}
                placeholder="09:00"
                value={preferences.summaryTime ?? ''}
                disabled={!preferences.emailEnabled}
                onChange={(event) =>
                  setPreferences((prev) => (prev ? { ...prev, summaryTime: event.target.value } : prev))
                }
                helperText={formatMessage(messages.summaryTimeHelper)}
              />
            )}
            <Button
              size="small"
              variant="outlined"
              disabled={preferencesSaving}
              onClick={handleSavePreferences}
              sx={{ alignSelf: 'flex-start' }}
            >
              {preferencesSaving ? formatMessage(messages.saving) : formatMessage(messages.saveEmailSettings)}
            </Button>
          </Stack>
        ) : null}
        {preferencesError && (
          <Typography variant="caption" color="error" sx={{ display: 'block', mt: 0.75 }}>
            {preferencesError}
          </Typography>
        )}
      </Box>

      {/* 20px on purpose: the 12px stack gap above completes the 32px the spinner has below */}
      {listInitialLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', pt: 2.5, pb: 4 }}>
          <CircularProgress size={28} />
        </Box>
      ) : error ? (
        <Typography variant="body2" color="error">
          {error}
        </Typography>
      ) : notifications.length === 0 ? (
        <Typography variant="body2" color="text.secondary" sx={{ py: 1 }}>
          {formatMessage(messages.noNotifications)}
        </Typography>
      ) : (
        <Stack spacing={0.75}>
          {notifications.map((notification) => {
            const typeLabel = notificationTargetTypeLabel(notification.targetType, formatMessage);
            const linkLabel = notificationTargetLinkLabel(notification, formatMessage);
            const canOpen = canOpenNotificationTarget(notification);

            return (
              <Box
                key={notification.id}
                sx={{
                  p: 1.25,
                  borderRadius: 1,
                  bgcolor: notification.archived ? 'action.disabledBackground' : 'action.hover',
                  opacity: notification.archived ? 0.85 : 1,
                  minWidth: 0
                }}
              >
                <Stack direction="row" spacing={0.75} alignItems="center" flexWrap="wrap" sx={{ mb: 0.35 }}>
                  <Typography variant="body2" fontWeight={500} sx={{ flex: 1, minWidth: 0 }}>
                    {notification.title}
                  </Typography>
                  {notification.resolved && (
                    <Chip
                      label={formatMessage(commonMessages.resolved)}
                      size="small"
                      color="success"
                      variant="outlined"
                      sx={{ height: 20, fontSize: '0.65rem' }}
                    />
                  )}
                  {notification.archived && (
                    <Chip
                      label={formatMessage(commonMessages.archived)}
                      size="small"
                      variant="outlined"
                      sx={{ height: 20, fontSize: '0.65rem' }}
                    />
                  )}
                </Stack>
                {notification.message && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', mb: 0.5 }}
                  >
                    {notification.message}
                  </Typography>
                )}
                {typeLabel && notification.targetId && (
                  <Typography
                    variant="caption"
                    component="div"
                    sx={{ display: 'block', mb: 0.5, wordBreak: 'break-word' }}
                  >
                    <Box component="span" color="text.secondary">
                      {typeLabel}:{' '}
                    </Box>
                    {canOpen ? (
                      <Box
                        component="button"
                        type="button"
                        title={
                          notification.targetType === 'content' ? formatMessage(messages.openInInspectMode) : undefined
                        }
                        onClick={() => handleOpenTarget(notification)}
                        sx={{
                          display: 'inline',
                          p: 0,
                          border: 'none',
                          background: 'none',
                          font: 'inherit',
                          fontSize: 'inherit',
                          lineHeight: 'inherit',
                          color: 'primary.main',
                          cursor: 'pointer',
                          fontWeight: 600,
                          textDecoration: 'underline',
                          textUnderlineOffset: 2,
                          wordBreak: 'break-all',
                          '&:hover': { color: 'primary.dark' }
                        }}
                      >
                        {linkLabel}
                      </Box>
                    ) : (
                      <Box component="span" color="text.secondary">
                        {linkLabel}
                      </Box>
                    )}
                  </Typography>
                )}
                <Typography variant="caption" color="text.secondary">
                  {formatDate(notification.createdOn, locale)}
                </Typography>
                {!notification.archived && (
                  <Stack direction="row" spacing={1} sx={{ mt: 0.75, flexWrap: 'wrap' }}>
                    <Button
                      size="small"
                      sx={{ px: 0, minWidth: 0 }}
                      onClick={() => handleResolve(notification.id, !notification.resolved)}
                    >
                      {notification.resolved
                        ? formatMessage(commonMessages.reopen)
                        : formatMessage(commonMessages.resolve)}
                    </Button>
                    <Button
                      size="small"
                      sx={{ px: 0, minWidth: 0 }}
                      onClick={() => handleArchive(notification.id, true)}
                    >
                      {formatMessage(commonMessages.archive)}
                    </Button>
                  </Stack>
                )}
                {notification.archived && (
                  <Button
                    size="small"
                    sx={{ mt: 0.75, px: 0, minWidth: 0 }}
                    onClick={() => handleArchive(notification.id, false)}
                  >
                    {formatMessage(commonMessages.restore)}
                  </Button>
                )}
              </Box>
            );
          })}
        </Stack>
      )}

      {!listInitialLoading && !error && (
        <Button
          size="small"
          sx={{ alignSelf: 'flex-start', px: 0, minWidth: 0 }}
          onClick={() => setShowArchived((prev) => !prev)}
        >
          {showArchived ? formatMessage(commonMessages.hideArchived) : formatMessage(commonMessages.showArchived)}
        </Button>
      )}
    </Stack>
  );
};

export default NotificationsPanel;
