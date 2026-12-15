import { describe, expect, it } from 'vitest';

import {
  BoardFilterState,
  countBoardCards,
  defaultBoardFilterState,
  filterBoardLists,
  isBoardFilterActive,
  isCardVisible,
  isOwnPackage,
  isOwnResponsibilityStep
} from '../../crafterwf-widget-bundle/boardFilters';
import { StepRoleRule } from '../../crafterwf-widget-bundle/stepRules';

const ME = 'author';

function card(id: string, createdByUsername?: string) {
  return { id, createdByUsername };
}

function step(id: string, roleRule: StepRoleRule | undefined, cards: ReturnType<typeof card>[]) {
  return { id, roleRule, cards };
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
  it('treats a step without a rule as nobody’s responsibility', () => {
    expect(isOwnResponsibilityStep(step('s', undefined, []), ['authors'])).toBe(false);
  });

  it('does not treat mode all as a rule', () => {
    expect(isOwnResponsibilityStep(step('s', { mode: 'all', roles: [] }, []), ['authors'])).toBe(false);
  });

  it('matches a satisfied include rule', () => {
    expect(isOwnResponsibilityStep(step('s', { mode: 'include', roles: ['authors'] }, []), ['authors'])).toBe(true);
  });

  it('does not match an unsatisfied include rule', () => {
    expect(isOwnResponsibilityStep(step('s', { mode: 'include', roles: ['reviewers'] }, []), ['authors'])).toBe(false);
  });

  it('does not match an exclude rule that hits the user', () => {
    expect(isOwnResponsibilityStep(step('s', { mode: 'exclude', roles: ['authors'] }, []), ['authors'])).toBe(false);
  });

  it('matches an exclude rule that spares the user', () => {
    expect(isOwnResponsibilityStep(step('s', { mode: 'exclude', roles: ['reviewers'] }, []), ['authors'])).toBe(true);
  });
});

describe('isCardVisible', () => {
  const foreignStep = step('s', { mode: 'include', roles: ['reviewers'] }, []);
  const ownStep = step('s', { mode: 'include', roles: ['authors'] }, []);

  it('shows every card without an active filter', () => {
    expect(isCardVisible(card('1', 'someone'), foreignStep, filters(false, false), ME, ['authors'])).toBe(true);
  });

  it('shows the own card with the mine filter', () => {
    expect(isCardVisible(card('1', ME), foreignStep, filters(true, false), ME, ['authors'])).toBe(true);
  });

  it('hides a foreign card in a foreign step with the mine filter', () => {
    expect(isCardVisible(card('1', 'someone'), foreignStep, filters(true, false), ME, ['authors'])).toBe(false);
  });

  it('shows a foreign card in the own step with the responsibility filter', () => {
    expect(isCardVisible(card('1', 'someone'), ownStep, filters(false, true), ME, ['authors'])).toBe(true);
  });

  it('hides the own card in a foreign step with only the responsibility filter', () => {
    expect(isCardVisible(card('1', ME), foreignStep, filters(false, true), ME, ['authors'])).toBe(false);
  });
});

describe('filterBoardLists', () => {
  // Mine in a foreign step, foreign in my step.
  const lists = [
    step('mine-step', { mode: 'include', roles: ['authors'] }, [card('a', ME), card('b', 'someone')]),
    step('foreign-step', { mode: 'include', roles: ['reviewers'] }, [card('c', ME), card('d', 'someone')])
  ];

  const visibleIds = (state: BoardFilterState) =>
    filterBoardLists(lists, state, ME, ['authors'])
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
    expect(filterBoardLists(lists, filters(true, false), ME, ['authors'])).toHaveLength(2);
  });

  it('returns the input itself without a filter', () => {
    expect(filterBoardLists(lists, filters(false, false), ME, ['authors'])).toBe(lists);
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
