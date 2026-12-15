import { describe, expect, it } from 'vitest';

import {
  extractMentionedUserIds,
  getMentionQuery,
  MentionUserRef,
  parseCommentBodyMentions,
  parseCommentDraftSegments
} from '../../../crafterwf-widget-bundle/utils/mentionUtils';

const admin: MentionUserRef = { id: 1, username: 'admin' };
const ann: MentionUserRef = { id: 2, username: 'ann' };
const anna: MentionUserRef = { id: 3, username: 'anna' };
const dotted: MentionUserRef = { id: 4, username: 'j.doe' };
const users = [admin, ann, anna, dotted];

describe('getMentionQuery', () => {
  it('returns the fragment after @ at the cursor', () => {
    expect(getMentionQuery('hello @adm', 10)).toBe('adm');
  });

  it('returns an empty query right after @', () => {
    expect(getMentionQuery('hello @', 7)).toBe('');
  });

  it('accepts @ at the start and after an opening bracket', () => {
    expect(getMentionQuery('@a', 2)).toBe('a');
    expect(getMentionQuery('(@j.do', 6)).toBe('j.do');
  });

  it('reads only the text before the cursor', () => {
    expect(getMentionQuery('hi @ad there', 6)).toBe('ad');
  });

  it('returns null inside an e-mail address', () => {
    expect(getMentionQuery('mail@adm', 8)).toBeNull();
  });

  it('returns null once the fragment is ended by a space', () => {
    expect(getMentionQuery('@admin ', 7)).toBeNull();
  });
});

describe('parseCommentBodyMentions', () => {
  it('returns no segment for an empty body', () => {
    expect(parseCommentBodyMentions('', users)).toEqual([]);
  });

  it('returns the body as text without users', () => {
    expect(parseCommentBodyMentions('hi @admin', [])).toEqual([{ type: 'text', value: 'hi @admin' }]);
  });

  it('splits text and mentions', () => {
    expect(parseCommentBodyMentions('hi @admin, see this', users)).toEqual([
      { type: 'text', value: 'hi ' },
      { type: 'mention', username: 'admin', user: admin },
      { type: 'text', value: ', see this' }
    ]);
  });

  it('lets the longest username win', () => {
    expect(parseCommentBodyMentions('@anna', users)).toEqual([{ type: 'mention', username: 'anna', user: anna }]);
  });

  it('matches case-insensitively and keeps the written form', () => {
    expect(parseCommentBodyMentions('@ADMIN', users)).toEqual([{ type: 'mention', username: 'ADMIN', user: admin }]);
  });

  it('matches a username with a dot', () => {
    expect(parseCommentBodyMentions('@j.doe', users)).toEqual([{ type: 'mention', username: 'j.doe', user: dotted }]);
  });

  it('does not treat an e-mail address as mention', () => {
    expect(parseCommentBodyMentions('write to x@admin.de', users)).toEqual([
      { type: 'text', value: 'write to x@admin.de' }
    ]);
  });

  it('does not match an unknown user', () => {
    expect(parseCommentBodyMentions('@bob', users)).toEqual([{ type: 'text', value: '@bob' }]);
  });
});

describe('extractMentionedUserIds', () => {
  it('returns the ids of all mentioned users once', () => {
    expect(extractMentionedUserIds('@admin and @Anna, again @admin', users)).toEqual([1, 3]);
  });

  it('does not count a shorter username contained in a longer mention', () => {
    expect(extractMentionedUserIds('@anna', users)).toEqual([3]);
  });

  it('ignores e-mail addresses and longer names', () => {
    expect(extractMentionedUserIds('x@admin and @admin.x and @administrator', users)).toEqual([]);
  });

  it('returns no id for a blank body or without users', () => {
    expect(extractMentionedUserIds('  ', users)).toEqual([]);
    expect(extractMentionedUserIds('@admin', [])).toEqual([]);
  });
});

describe('parseCommentDraftSegments', () => {
  it('returns no segment for an empty draft', () => {
    expect(parseCommentDraftSegments('', users, 0)).toEqual([]);
  });

  it('marks the fragment being typed as pending mention', () => {
    expect(parseCommentDraftSegments('hi @adm', users, 7)).toEqual([
      { type: 'text', value: 'hi ' },
      { type: 'pendingMention', value: '@adm' }
    ]);
  });

  it('keeps the text behind the cursor', () => {
    expect(parseCommentDraftSegments('@admin hi @ad there', users, 13)).toEqual([
      { type: 'mention', username: 'admin', user: admin },
      { type: 'text', value: ' hi ' },
      { type: 'pendingMention', value: '@ad' },
      { type: 'text', value: ' there' }
    ]);
  });

  it('parses the draft as a finished body when no fragment is being typed', () => {
    expect(parseCommentDraftSegments('hi @admin ', users, 10)).toEqual(parseCommentBodyMentions('hi @admin ', users));
  });
});
