/**
 * Feeds for the dialogs that pick content, the recent activity of the user and the unpublished work of the site, mapped
 * to one entry shape. Neither feed filters by item type, so both can offer templates, scripts and other code.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */

import { fetchMyActivity, fetchUnpublished } from '@craftercms/studio-ui/services/dashboard';
import type { Activity } from '@craftercms/studio-ui/models/Activity';
import type { SandboxItem } from '@craftercms/studio-ui/models/Item';
import { defineMessages, MessageDescriptor } from 'react-intl';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { formatDateTime } from './dateTimeFormatting';
import { isValidContentPath } from './attachmentUtils';

const FEED_LIMIT = 50;

const RECENT_ACTIVITY_ACTIONS = ['CREATE', 'UPDATE', 'MOVE'] as const;

const messages = defineMessages({
  recentActivity: {
    id: 'de.xima.craftercms.plugin.crafterwf.contentAttachFeeds.recentActivity',
    defaultMessage: '{action, select, CREATE {Created} UPDATE {Updated} MOVE {Moved} other {{actionName}}}'
  },
  recentActivityAt: {
    id: 'de.xima.craftercms.plugin.crafterwf.contentAttachFeeds.recentActivityAt',
    defaultMessage: '{action, select, CREATE {Created} UPDATE {Updated} MOVE {Moved} other {{actionName}}} · {when}'
  },
  modifiedAt: {
    id: 'de.xima.craftercms.plugin.crafterwf.contentAttachFeeds.modifiedAt',
    defaultMessage: 'Modified · {when}'
  },
  unpublished: {
    id: 'de.xima.craftercms.plugin.crafterwf.contentAttachFeeds.unpublished',
    defaultMessage: 'Unpublished'
  }
});

export type ContentAttachFeedId = 'search' | 'recent' | 'unpublished';

/** A feed entry's secondary line, formatted by the rendering component in the user's Studio language. */
export interface ContentAttachFeedSubtitle {
  message: MessageDescriptor;
  values?: Record<string, string>;
}

export interface ContentAttachFeedEntry {
  path: string;
  label?: string | null;
  systemType?: string;
  subtitle?: ContentAttachFeedSubtitle;
}

/**
 * Builds the subtitle of a recent-activity entry from the action and, if known, its time.
 *
 * @param actionType Studio's activity action, actions without their own text show the raw value in lower case
 * @param when the already formatted action time, empty when unknown
 * @return the subtitle message with its values
 */
function activitySubtitle(actionType: Activity['actionType'], when: string): ContentAttachFeedSubtitle {
  const values = { action: actionType, actionName: actionType.replace(/_/g, ' ').toLowerCase(), when };
  return { message: when ? messages.recentActivityAt : messages.recentActivity, values };
}

function dedupeRecentActivity(activities: Activity[]): ContentAttachFeedEntry[] {
  const seen = new Set<string>();
  const entries: ContentAttachFeedEntry[] = [];

  activities.forEach((activity) => {
    const path = activity.item?.path?.trim();
    if (!path || seen.has(path)) {
      return;
    }
    seen.add(path);
    const when = activity.actionTimestamp ? formatDateTime(activity.actionTimestamp) : '';
    entries.push({
      path,
      label: activity.item?.label,
      systemType: activity.item?.systemType,
      subtitle: activitySubtitle(activity.actionType, when)
    });
  });

  return entries;
}

export function loadMyRecentActivityFeed(siteId: string): Observable<ContentAttachFeedEntry[]> {
  return fetchMyActivity(siteId, {
    limit: FEED_LIMIT,
    offset: 0,
    actions: [...RECENT_ACTIVITY_ACTIONS]
  }).pipe(
    map((activities) => dedupeRecentActivity(activities as Activity[])),
    catchError(() => of([]))
  );
}

export function loadUnpublishedWorkFeed(siteId: string): Observable<ContentAttachFeedEntry[]> {
  return fetchUnpublished(siteId, {
    limit: FEED_LIMIT,
    offset: 0,
    sortBy: 'dateModified',
    sortOrder: 'desc'
  }).pipe(
    map((items) =>
      (items as SandboxItem[])
        .filter((item) => isValidContentPath(item.path))
        .map((item) => ({
          path: item.path.trim(),
          label: item.label,
          systemType: item.systemType,
          subtitle: item.dateModified
            ? { message: messages.modifiedAt, values: { when: formatDateTime(item.dateModified) } }
            : { message: messages.unpublished }
        }))
    ),
    catchError(() => of([]))
  );
}

export function excludeAttachedPaths(
  entries: ContentAttachFeedEntry[],
  attachedPaths: string[]
): ContentAttachFeedEntry[] {
  if (!attachedPaths.length) {
    return entries;
  }
  const attached = new Set(attachedPaths);
  return entries.filter((entry) => !attached.has(entry.path));
}
