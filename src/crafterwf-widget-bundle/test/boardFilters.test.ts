import { describe, expect, it } from 'vite-plus/test';

import {
  BoardFilterState,
  countBoardCards,
  defaultBoardFilterState,
  filterBoardLists,
  isBoardFilterActive,
  isCardVisible,
  isOwnPackage,
  isOwnResponsibilityStep
} from '../src/boardFilters';

const ME = 'author';

function card(id: string, creatorUsername?: string) {
  return { id, createdBy: creatorUsername === undefined ? null : { username: creatorUsername } };
}

function step(id: string, responsibleRoles: string[] | undefined, cards: ReturnType<typeof card>[]) {
  return { id, responsibleRoles, cards };
}

const filters = (mine: boolean, myResponsibility: boolean): BoardFilterState => ({ mine, myResponsibility });

describe('defaultBoardFilterState', () => {
  it('starts with both filters off', () => {
    expect(defaultBoardFilterState()).toEqual(filters(false, false));
  });

  it('returns a fresh object on each call', () => {
    expect(defaultBoardFilterState()).not.toBe(defaultBoardFilterState());
  });
});

describe('isBoardFilterActive', () => {
  it('is inactive without a filter', () => {
    expect(isBoardFilterActive(filters(false, false))).toBe(false);
  });

  it('is active with one filter', () => {
    expect(isBoardFilterActive(filters(false, true))).toBe(true);
    expect(isBoardFilterActive(filters(true, false))).toBe(true);
  });
});

describe('isOwnPackage', () => {
  it('matches the own package', () => {
    expect(isOwnPackage(card('1', ME), ME)).toBe(true);
  });

  it('does not match a foreign package', () => {
    expect(isOwnPackage(card('1', 'someone'), ME)).toBe(false);
  });

  it('never matches an empty creator', () => {
    expect(isOwnPackage(card('1', ''), ME)).toBe(false);
  });

  it('never matches a missing creator', () => {
    expect(isOwnPackage(card('1'), ME)).toBe(false);
  });

  it('never matches without a current user', () => {
    expect(isOwnPackage(card('1', ME), undefined)).toBe(false);
  });
});

describe('isOwnResponsibilityStep', () => {
  it.each([[undefined], [[]]])('treats a step without responsible roles as nobody’s responsibility (%j)', (roles) => {
    expect(isOwnResponsibilityStep(step('s', roles, []), ['author'])).toBe(false);
  });

  it('matches a step that names one of the user’s roles', () => {
    expect(isOwnResponsibilityStep(step('s', ['reviewer', 'author'], []), ['author', 'admin'])).toBe(true);
  });

  it('does not match a step that names none of the user’s roles', () => {
    expect(isOwnResponsibilityStep(step('s', ['reviewer'], []), ['author', 'admin'])).toBe(false);
  });

  it('compares roles case-insensitively', () => {
    expect(isOwnResponsibilityStep(step('s', ['Reviewer'], []), ['reviewer'])).toBe(true);
  });
});

describe('isCardVisible', () => {
  const foreignStep = step('s', ['reviewer'], []);
  const ownStep = step('s', ['author'], []);

  it('shows every card without an active filter', () => {
    expect(isCardVisible(card('1', 'someone'), foreignStep, filters(false, false), ME, ['author'])).toBe(true);
  });

  it('shows the own card with the mine filter', () => {
    expect(isCardVisible(card('1', ME), foreignStep, filters(true, false), ME, ['author'])).toBe(true);
  });

  it('hides a foreign card in a foreign step with the mine filter', () => {
    expect(isCardVisible(card('1', 'someone'), foreignStep, filters(true, false), ME, ['author'])).toBe(false);
  });

  it('shows a foreign card in the own step with the responsibility filter', () => {
    expect(isCardVisible(card('1', 'someone'), ownStep, filters(false, true), ME, ['author'])).toBe(true);
  });

  it('hides the own card in a foreign step with only the responsibility filter', () => {
    expect(isCardVisible(card('1', ME), foreignStep, filters(false, true), ME, ['author'])).toBe(false);
  });
});

describe('filterBoardLists', () => {
  // Mine in a foreign step, foreign in my step.
  const lists = [
    step('mine-step', ['author'], [card('a', ME), card('b', 'someone')]),
    step('foreign-step', ['reviewer'], [card('c', ME), card('d', 'someone')])
  ];

  const visibleIds = (state: BoardFilterState) =>
    filterBoardLists(lists, state, ME, ['author'])
      .flatMap((list) => list.cards)
      .map((item) => item.id);

  it('shows everything without a filter', () => {
    expect(visibleIds(filters(false, false))).toEqual(['a', 'b', 'c', 'd']);
  });

  it('shows own packages across steps with the mine filter', () => {
    expect(visibleIds(filters(true, false))).toEqual(['a', 'c']);
  });

  it('shows the whole own step with the responsibility filter', () => {
    expect(visibleIds(filters(false, true))).toEqual(['a', 'b']);
  });

  it('shows the union with both filters', () => {
    expect(visibleIds(filters(true, true))).toEqual(['a', 'b', 'c']);
  });

  it('keeps every step in the output', () => {
    expect(filterBoardLists(lists, filters(true, false), ME, ['author'])).toHaveLength(2);
  });

  it('returns the input itself without a filter', () => {
    expect(filterBoardLists(lists, filters(false, false), ME, ['author'])).toBe(lists);
  });
});

describe('countBoardCards', () => {
  it('counts the cards over all steps', () => {
    expect(countBoardCards([step('a', undefined, [card('1'), card('2')]), step('b', undefined, [card('3')])])).toBe(3);
  });

  it('counts zero without lists', () => {
    expect(countBoardCards(null)).toBe(0);
    expect(countBoardCards(undefined)).toBe(0);
  });
});
