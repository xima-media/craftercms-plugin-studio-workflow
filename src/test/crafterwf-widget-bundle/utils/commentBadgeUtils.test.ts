import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { WorkflowComment } from '../../../crafterwf-widget-bundle/api/workflowApi';
import {
  collectCommentsForContentPath,
  commentMentionsUsername,
  COMMENTS_UPDATED_EVENT,
  countCommentBadgeState,
  isUnreadComment,
  markCommentsViewed,
  notifyCommentsUpdated
} from '../../../crafterwf-widget-bundle/utils/commentBadgeUtils';

const ME = 7;

function comment(id: string, overrides: Partial<WorkflowComment> = {}): WorkflowComment {
  return {
    id,
    targetId: '/site/website/index.xml',
    targetType: 'content',
    body: 'text',
    authorId: 1,
    createdOn: '2026-12-10T10:00:00Z',
    ...overrides
  };
}

beforeEach(() => {
  sessionStorage.clear();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('commentMentionsUsername', () => {
  it('finds a mention case-insensitively', () => {
    expect(commentMentionsUsername('hi @Admin', 'admin')).toBe(true);
  });

  it('ignores e-mail addresses and longer names', () => {
    expect(commentMentionsUsername('x@admin', 'admin')).toBe(false);
    expect(commentMentionsUsername('@admin.x', 'admin')).toBe(false);
    expect(commentMentionsUsername('@admin@x', 'admin')).toBe(false);
  });

  it('escapes regex characters of the username', () => {
    expect(commentMentionsUsername('@j.doe', 'j.doe')).toBe(true);
    expect(commentMentionsUsername('@jxdoe', 'j.doe')).toBe(false);
  });

  it('is false for a blank body or username', () => {
    expect(commentMentionsUsername(' ', 'admin')).toBe(false);
    expect(commentMentionsUsername('@admin', ' ')).toBe(false);
  });
});

describe('isUnreadComment', () => {
  it('counts a foreign comment without a view as unread', () => {
    expect(isUnreadComment(comment('c'), ME)).toBe(true);
  });

  it('never counts resolved or archived comments', () => {
    expect(isUnreadComment(comment('c', { resolved: true }), ME)).toBe(false);
    expect(isUnreadComment(comment('c', { archived: true }), ME)).toBe(false);
  });

  it('never counts own comments', () => {
    expect(isUnreadComment(comment('c', { authorId: ME }), ME)).toBe(false);
  });

  it('counts every author when the current user is unknown', () => {
    expect(isUnreadComment(comment('c', { authorId: ME }), undefined)).toBe(true);
  });

  it('does not count comments created up to the last view', () => {
    expect(isUnreadComment(comment('c'), ME, '2026-12-10T10:00:00Z')).toBe(false);
    expect(isUnreadComment(comment('c'), ME, '2026-12-10T09:59:59Z')).toBe(true);
  });

  it('counts the comment when a date does not parse', () => {
    expect(isUnreadComment(comment('c'), ME, 'never')).toBe(true);
    expect(isUnreadComment(comment('c', { createdOn: undefined }), ME, '2026-12-11T00:00:00Z')).toBe(true);
  });
});

describe('countCommentBadgeState', () => {
  const comments = [
    comment('foreign'),
    comment('mention', { body: 'see @author' }),
    comment('own', { authorId: ME, body: '@author' }),
    comment('resolved', { resolved: true, body: '@author' })
  ];

  it('counts unread comments and the mentions among them', () => {
    expect(countCommentBadgeState(comments, ME, 'author', 'site', '/site/a.xml')).toEqual({
      unreadCount: 2,
      mentionCount: 1
    });
  });

  it('counts no mention without a current username', () => {
    expect(countCommentBadgeState(comments, ME, undefined, 'site', '/site/a.xml').mentionCount).toBe(0);
  });

  it('counts nothing after the comments were viewed', () => {
    vi.useFakeTimers({ now: new Date('2026-12-11T00:00:00Z'), toFake: ['Date'] });
    markCommentsViewed('site', '/site/a.xml');
    expect(countCommentBadgeState(comments, ME, 'author', 'site', '/site/a.xml')).toEqual({
      unreadCount: 0,
      mentionCount: 0
    });
  });

  it('keeps the view per site and content path', () => {
    vi.useFakeTimers({ now: new Date('2026-12-11T00:00:00Z'), toFake: ['Date'] });
    markCommentsViewed('site', '/site/a.xml');
    expect(countCommentBadgeState(comments, ME, 'author', 'site', '/site/b.xml').unreadCount).toBe(2);
    expect(countCommentBadgeState(comments, ME, 'author', 'other', '/site/a.xml').unreadCount).toBe(2);
  });
});

describe('collectCommentsForContentPath', () => {
  it('puts the content comments first, then those of every package', () => {
    const result = collectCommentsForContentPath(
      [comment('c1')],
      [{ comments: [comment('p1'), comment('p2')] }, { comments: undefined }, { comments: [comment('p3')] }]
    );
    expect(result.map((item) => item.id)).toEqual(['c1', 'p1', 'p2', 'p3']);
  });
});

describe('notifyCommentsUpdated', () => {
  it('dispatches the update event on the window', () => {
    const listener = vi.fn();
    window.addEventListener(COMMENTS_UPDATED_EVENT, listener);
    notifyCommentsUpdated();
    window.removeEventListener(COMMENTS_UPDATED_EVENT, listener);
    expect(listener).toHaveBeenCalledTimes(1);
  });
});
