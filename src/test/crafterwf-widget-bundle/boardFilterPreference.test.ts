import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { readBoardFilterState, writeBoardFilterState } from '../../crafterwf-widget-bundle/boardFilterPreference';

const OFF = { mine: false, myResponsibility: false };

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('readBoardFilterState', () => {
  it('returns both filters off when nothing is stored', () => {
    expect(readBoardFilterState('site', 'wf1')).toEqual(OFF);
  });

  it('returns what was written for the same site and workflow', () => {
    writeBoardFilterState('site', 'wf1', { mine: true, myResponsibility: false });
    expect(readBoardFilterState('site', 'wf1')).toEqual({ mine: true, myResponsibility: false });
  });

  it('keeps the state per site and workflow', () => {
    writeBoardFilterState('site', 'wf1', { mine: true, myResponsibility: true });
    expect(readBoardFilterState('site', 'wf2')).toEqual(OFF);
    expect(readBoardFilterState('other', 'wf1')).toEqual(OFF);
  });

  it('stores a state without site and workflow under its own key', () => {
    writeBoardFilterState(undefined, undefined, { mine: false, myResponsibility: true });
    expect(readBoardFilterState()).toEqual({ mine: false, myResponsibility: true });
    expect(readBoardFilterState('site', 'wf1')).toEqual(OFF);
  });

  it('returns only the filter fields of a stored value', () => {
    localStorage.setItem(
      'crafterwf:board-filters:site:wf1',
      JSON.stringify({ mine: true, myResponsibility: true, x: 1 })
    );
    expect(readBoardFilterState('site', 'wf1')).toEqual({ mine: true, myResponsibility: true });
  });

  it.each(['{"mine":"yes","myResponsibility":false}', '{"mine":true}', 'null', '42', '{not json'])(
    'falls back to both filters off for the stored value %s',
    (stored) => {
      localStorage.setItem('crafterwf:board-filters:site:wf1', stored);
      expect(readBoardFilterState('site', 'wf1')).toEqual(OFF);
    }
  );
});

describe('writeBoardFilterState', () => {
  it('swallows a storage that refuses to write', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });
    expect(() => writeBoardFilterState('site', 'wf1', { mine: true, myResponsibility: false })).not.toThrow();
  });
});
