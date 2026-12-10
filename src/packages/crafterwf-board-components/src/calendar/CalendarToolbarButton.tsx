import * as React from 'react';
import { useCallback, useEffect, useState } from 'react';

import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import { IconButton, Tooltip } from '@mui/material';
import { useDispatch } from 'react-redux';
import { defineMessages } from 'react-intl';

import useActiveSiteId from '@craftercms/studio-ui/hooks/useActiveSiteId';

import { TASKS_UPDATED_EVENT } from '../api/taskApi';
import { useWidgetTitle } from '../i18n/useWidgetTitle';
import { loadSiteCalendarEvents } from './loadSiteCalendarEvents';
import { CALENDAR_UPDATED_EVENT } from '../types/calendarEvent';
import { countEventsOnDay, countOverdueCalendarEvents } from '../utils/calendarEventUtils';
import { openCalendarDialog } from '../utils/openCalendarDialog';
import { startOfDay } from '../utils/taskCalendarUtils';
import { ToolbarIconBadge } from '../utils/toolbarBadge';

const messages = defineMessages({
  title: {
    id: 'org.rd.plugin.crafterwf.calendarToolbarButton.title',
    defaultMessage: 'Calendar'
  }
});

/**
 * Studio toolbar button that opens the site calendar, its badge counting today's entries and turning red while any are
 * overdue.
 *
 * @param props the widget configuration, whose `title` overrides the default label.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
export function CalendarToolbarButton(props: Record<string, unknown>) {
  const dispatch = useDispatch();
  const siteId = useActiveSiteId();
  const title = useWidgetTitle(props.title, messages.title);
  const [todayCount, setTodayCount] = useState(0);
  const [overdueCount, setOverdueCount] = useState(0);

  const refreshTodayCount = useCallback(() => {
    if (!siteId) {
      setTodayCount(0);
      setOverdueCount(0);
      return;
    }
    loadSiteCalendarEvents(siteId).subscribe({
      next(events) {
        const today = startOfDay(new Date());
        setTodayCount(countEventsOnDay(events, today));
        setOverdueCount(countOverdueCalendarEvents(events));
      },
      error(e) {
        console.error(e);
      }
    });
  }, [siteId]);

  useEffect(() => {
    refreshTodayCount();
    const intervalId = window.setInterval(refreshTodayCount, 60000);
    const handleUpdated = () => refreshTodayCount();
    window.addEventListener(TASKS_UPDATED_EVENT, handleUpdated);
    window.addEventListener(CALENDAR_UPDATED_EVENT, handleUpdated);
    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener(TASKS_UPDATED_EVENT, handleUpdated);
      window.removeEventListener(CALENDAR_UPDATED_EVENT, handleUpdated);
    };
  }, [refreshTodayCount]);

  const openCalendar = () => {
    openCalendarDialog(dispatch, title, siteId ?? undefined);
    refreshTodayCount();
  };

  return (
    <Tooltip title={title}>
      <span>
        <IconButton aria-label={title} size="large" {...props} onClick={openCalendar}>
          <ToolbarIconBadge
            count={todayCount}
            overdueCount={overdueCount}
            color={overdueCount > 0 ? 'error' : 'primary'}
          >
            <CalendarMonthRoundedIcon />
          </ToolbarIconBadge>
        </IconButton>
      </span>
    </Tooltip>
  );
}

export default CalendarToolbarButton;
