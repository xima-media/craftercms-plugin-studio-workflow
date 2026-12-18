/**
 * Client calls and types for the in-app notifications of the current user and their email preferences, along with the
 * browser event other widgets listen to when notifications change.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
import { Observable } from 'rxjs';

import { pluginApiGet, pluginApiPost } from './pluginApi';

export interface WorkflowNotification {
  id: string;
  siteId: string;
  userId: number;
  title: string;
  message?: string;
  targetType?: string;
  targetId?: string;
  targetTitle?: string;
  targetWorkflowId?: string;
  read: boolean;
  resolved: boolean;
  archived: boolean;
  createdOn?: string;
  modifiedOn?: string;
}

export const NOTIFICATIONS_UPDATED_EVENT = 'crafterwf:notifications-updated';

/** Announces that notifications changed, so the toolbar badge refreshes its count. */
export function notifyNotificationsUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(NOTIFICATIONS_UPDATED_EVENT));
  }
}

/**
 * Lists the notifications of the current user, newest first, without marking any as read.
 *
 * @param siteId the active site
 * @param unreadOnly true to list only unread notifications
 * @param includeResolved false to leave out resolved notifications
 * @param includeArchived true to include archived notifications
 * @returns the notifications, or a `PluginApiError` with `SCHEMA_NOT_READY`
 */
export function listNotifications(
  siteId: string,
  unreadOnly = false,
  includeResolved = true,
  includeArchived = false
): Observable<{ notifications: WorkflowNotification[] }> {
  return pluginApiGet<{ notifications: WorkflowNotification[] }>(siteId, 'notification/list', {
    unreadOnly,
    includeResolved,
    includeArchived
  });
}

/**
 * Counts the unread notifications of the current user, leaving out archived ones.
 *
 * @param siteId the active site
 * @returns the count, or a `PluginApiError` with `SCHEMA_NOT_READY`
 */
export function getUnreadNotificationCount(siteId: string): Observable<{ unreadCount: number }> {
  return pluginApiGet<{ unreadCount: number }>(siteId, 'notification/unread-count');
}

/**
 * Marks notifications of the current user as read, all or none.
 *
 * @param siteId the active site
 * @param notificationIds the notifications to mark, must not be empty
 * @returns the remaining unread count, or a `PluginApiError` with `NOTIFICATION_NOT_FOUND` for an unknown ID
 */
export function markNotificationsRead(siteId: string, notificationIds: string[]): Observable<{ unreadCount: number }> {
  return pluginApiPost<{ unreadCount: number }>(siteId, 'notification/mark-read', { notificationIds });
}

/**
 * Marks a notification of the current user as done or reopens it.
 *
 * @param siteId the active site
 * @param notificationId the notification
 * @param resolved true to mark it done, false to reopen it
 * @returns the changed notification, or a `PluginApiError` with `NOTIFICATION_NOT_FOUND`
 */
export function resolveNotification(
  siteId: string,
  notificationId: string,
  resolved: boolean
): Observable<WorkflowNotification> {
  return pluginApiPost<WorkflowNotification>(siteId, 'notification/resolve', { notificationId, resolved });
}

/**
 * Archives a notification of the current user or restores it from the archive.
 *
 * @param siteId the active site
 * @param notificationId the notification
 * @param archived true to archive, false to restore
 * @returns the changed notification, or a `PluginApiError` with `NOTIFICATION_NOT_FOUND`
 */
export function archiveNotification(
  siteId: string,
  notificationId: string,
  archived: boolean
): Observable<WorkflowNotification> {
  return pluginApiPost<WorkflowNotification>(siteId, 'notification/archive', { notificationId, archived });
}

export interface NotificationPreferences {
  siteId: string;
  userId: number;
  deliveryMode: 'immediate' | 'daily_summary';
  summaryTime?: string | null;
  emailEnabled: boolean;
  modifiedOn?: string | null;
}

/**
 * Reads the email preferences of the current user.
 *
 * @param siteId the active site
 * @returns the preferences, defaults when none are saved, or a `PluginApiError` with `SCHEMA_NOT_READY`
 */
export function getNotificationPreferences(siteId: string): Observable<NotificationPreferences> {
  return pluginApiGet<NotificationPreferences>(siteId, 'notification/preferences/get');
}

/**
 * Saves the email preferences of the current user.
 *
 * @param siteId the active site
 * @param preferences the values to save, an empty summary time is stored as none
 * @returns the saved preferences, or a `PluginApiError` with `INVALID_PARAMETER` for an unknown delivery mode
 */
export function saveNotificationPreferences(
  siteId: string,
  preferences: Pick<NotificationPreferences, 'deliveryMode' | 'summaryTime' | 'emailEnabled'>
): Observable<NotificationPreferences> {
  return pluginApiPost<NotificationPreferences>(siteId, 'notification/preferences/save', {
    deliveryMode: preferences.deliveryMode,
    summaryTime: preferences.summaryTime ?? null,
    emailEnabled: preferences.emailEnabled
  });
}
