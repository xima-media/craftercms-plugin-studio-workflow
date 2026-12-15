import {
  BoardFilterState,
  countBoardCards,
  filterBoardLists,
  isBoardFilterActive,
  isOwnPackage,
  isOwnResponsibilityStep
} from './boardFilters';
import { StepRoleRule } from './stepRules';

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(message);
  }
}

const ME = 'author';

function card(id: string, createdByUsername?: string) {
  return { id, createdByUsername };
}

function step(id: string, roleRule: StepRoleRule | undefined, cards: ReturnType<typeof card>[]) {
  return { id, roleRule, cards };
}

const filters = (mine: boolean, myResponsibility: boolean): BoardFilterState => ({ mine, myResponsibility });

assert(!isBoardFilterActive(filters(false, false)), 'no filter is inactive');
assert(isBoardFilterActive(filters(false, true)), 'one filter is active');

// Creator match.
assert(isOwnPackage(card('1', ME), ME), 'own package matches');
assert(!isOwnPackage(card('1', 'someone'), ME), 'foreign package does not match');
assert(!isOwnPackage(card('1', ''), ME), 'empty creator never matches');
assert(!isOwnPackage(card('1'), ME), 'missing creator never matches');
assert(!isOwnPackage(card('1', ME), undefined), 'missing current user never matches');

// Responsibility per step.
const noRule = step('s', undefined, []);
const includeMine = step('s', { mode: 'include', roles: ['authors'] }, []);
const includeOther = step('s', { mode: 'include', roles: ['reviewers'] }, []);
const excludeMine = step('s', { mode: 'exclude', roles: ['authors'] }, []);
const excludeOther = step('s', { mode: 'exclude', roles: ['reviewers'] }, []);

assert(!isOwnResponsibilityStep(noRule, ['authors']), 'step without a rule belongs to nobody');
assert(!isOwnResponsibilityStep(step('s', { mode: 'all', roles: [] }, []), ['authors']), 'mode all is not a rule');
assert(isOwnResponsibilityStep(includeMine, ['authors']), 'include rule satisfied');
assert(!isOwnResponsibilityStep(includeOther, ['authors']), 'include rule not satisfied');
assert(!isOwnResponsibilityStep(excludeMine, ['authors']), 'exclude rule hits the user');
assert(isOwnResponsibilityStep(excludeOther, ['authors']), 'exclude rule spares the user');

// Board derivation: mine in a foreign step, foreign in my step.
const lists = [
  step('mine-step', { mode: 'include', roles: ['authors'] }, [card('a', ME), card('b', 'someone')]),
  step('foreign-step', { mode: 'include', roles: ['reviewers'] }, [card('c', ME), card('d', 'someone')])
];

const visibleIds = (state: BoardFilterState) =>
  filterBoardLists(lists, state, ME, ['authors'])
    .flatMap((list) => list.cards)
    .map((item) => item.id);

assert(visibleIds(filters(false, false)).join() === 'a,b,c,d', 'no filter shows everything');
assert(visibleIds(filters(true, false)).join() === 'a,c', 'mine shows own packages across steps');
assert(visibleIds(filters(false, true)).join() === 'a,b', 'responsibility shows the whole own step');
assert(visibleIds(filters(true, true)).join() === 'a,b,c', 'both filters show the union');

assert(filterBoardLists(lists, filters(true, false), ME, ['authors']).length === 2, 'steps are kept in the output');
assert(filterBoardLists(lists, filters(false, false), ME, ['authors']) === lists, 'no filter returns the input');
assert(countBoardCards(lists) === 4, 'card count over all steps');
assert(countBoardCards(null) === 0, 'card count without lists');

console.log('boardFilters tests passed');
