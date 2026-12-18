import { firstValueFrom, of } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vite-plus/test';

const ajax = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn(), postJSON: vi.fn() }));
vi.mock('@craftercms/studio-ui/utils/ajax', () => ajax);

import {
  archiveNotification,
  getNotificationPreferences,
  getUnreadNotificationCount,
  listNotifications,
  markNotificationsRead,
  resolveNotification,
  saveNotificationPreferences
} from '../../src/api/notificationApi';
import { PLUGIN_SERVICE_BASE } from '../../src/api/pluginApi';

const envelope = (result: unknown) => of({ response: { result } });
const url = (path: string, query = '') => `${PLUGIN_SERVICE_BASE}/${path}.json?siteId=site${query}`;

describe('notification calls', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('lists the notifications with GET and the default filters', async () => {
    ajax.get.mockReturnValue(envelope({ notifications: [{ id: 'n1' }] }));

    const result = await firstValueFrom(listNotifications('site'));

    expect(result).toEqual({ notifications: [{ id: 'n1' }] });
    expect(ajax.get).toHaveBeenCalledWith(
      url('notification/list', '&unreadOnly=false&includeResolved=true&includeArchived=false')
    );
  });

  it('lists the notifications with the given filters', async () => {
    ajax.get.mockReturnValue(envelope({ notifications: [] }));

    await firstValueFrom(listNotifications('site', true, false, true));

    expect(ajax.get).toHaveBeenCalledWith(
      url('notification/list', '&unreadOnly=true&includeResolved=false&includeArchived=true')
    );
  });

  it('reads the unread count with GET', async () => {
    ajax.get.mockReturnValue(envelope({ unreadCount: 4 }));

    const result = await firstValueFrom(getUnreadNotificationCount('site'));

    expect(result).toEqual({ unreadCount: 4 });
    expect(ajax.get).toHaveBeenCalledWith(url('notification/unread-count'));
  });

  it('marks notifications as read with a JSON body', async () => {
    ajax.postJSON.mockReturnValue(envelope({ unreadCount: 0 }));

    const result = await firstValueFrom(markNotificationsRead('site', ['n1', 'n2']));

    expect(result).toEqual({ unreadCount: 0 });
    expect(ajax.postJSON).toHaveBeenCalledWith(url('notification/mark-read'), { notificationIds: ['n1', 'n2'] });
  });

  it('resolves a notification with a JSON body', async () => {
    ajax.postJSON.mockReturnValue(envelope({ id: 'n1', resolved: true }));

    const result = await firstValueFrom(resolveNotification('site', 'n1', true));

    expect(result.resolved).toBe(true);
    expect(ajax.postJSON).toHaveBeenCalledWith(url('notification/resolve'), { notificationId: 'n1', resolved: true });
  });

  it('archives a notification with a JSON body', async () => {
    ajax.postJSON.mockReturnValue(envelope({ id: 'n1', archived: false }));

    await firstValueFrom(archiveNotification('site', 'n1', false));

    expect(ajax.postJSON).toHaveBeenCalledWith(url('notification/archive'), { notificationId: 'n1', archived: false });
  });

  it('reads the preferences with GET', async () => {
    ajax.get.mockReturnValue(envelope({ deliveryMode: 'immediate', emailEnabled: true }));

    const result = await firstValueFrom(getNotificationPreferences('site'));

    expect(result.emailEnabled).toBe(true);
    expect(ajax.get).toHaveBeenCalledWith(url('notification/preferences/get'));
  });

  it('saves the preferences with a JSON body, an absent summary time as null', async () => {
    ajax.postJSON.mockReturnValue(envelope({ deliveryMode: 'daily_summary', emailEnabled: false }));

    await firstValueFrom(saveNotificationPreferences('site', { deliveryMode: 'daily_summary', emailEnabled: false }));

    expect(ajax.postJSON).toHaveBeenCalledWith(url('notification/preferences/save'), {
      deliveryMode: 'daily_summary',
      summaryTime: null,
      emailEnabled: false
    });
  });
});
