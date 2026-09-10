/**
 * Board filters that narrow the visible packages to the ones the signed-in user has a relation to.
 *
 * The two filters are values of a single dimension, not two independent ones, so they are combined
 * additively: a card stays visible as soon as one active filter matches it. Steps always pass through
 * unchanged, only their cards are filtered, so an empty column still shows where a package could go.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.12
 */
import CardRecord from './types/CardRecord';
import { evaluateRoleRule, hasConfiguredRoleRule, StepRoleRule } from './stepRules';

export interface BoardFilterState {
  /** Show packages the signed-in user created. */
  mine: boolean;
  /** Show packages sitting in a step whose configured role rule the signed-in user satisfies. */
  myResponsibility: boolean;
}

/** Minimal step shape the filters read, so that they apply to any board list projection. */
export interface BoardFilterStep<C> {
  roleRule?: StepRoleRule;
  cards: C[];
}

export function defaultBoardFilterState(): BoardFilterState {
  return { mine: false, myResponsibility: false };
}

export function isBoardFilterActive(filters: BoardFilterState): boolean {
  return filters.mine || filters.myResponsibility;
}

/**
 * Whether the package was created by the signed-in user.
 *
 * @param currentUsername signed-in user, an empty or missing name never matches.
 */
export function isOwnPackage(card: Pick<CardRecord, 'createdByUsername'>, currentUsername?: string): boolean {
  if (!currentUsername || !card.createdByUsername) {
    return false;
  }
  return card.createdByUsername === currentUsername;
}

/**
 * Whether the step carries a configured role rule that the signed-in user satisfies.
 *
 * A step without a configured rule is nobody's responsibility in particular, so it never matches.
 */
export function isOwnResponsibilityStep(step: { roleRule?: StepRoleRule }, currentUserGroups: string[]): boolean {
  if (!hasConfiguredRoleRule(step.roleRule)) {
    return false;
  }
  return evaluateRoleRule(step.roleRule, currentUserGroups).allowed;
}

/**
 * Whether the card passes the active filters within its step.
 *
 * @return true when no filter is active, otherwise true as soon as one active filter matches.
 */
export function isCardVisible<C extends Pick<CardRecord, 'createdByUsername'>>(
  card: C,
  step: { roleRule?: StepRoleRule },
  filters: BoardFilterState,
  currentUsername: string | undefined,
  currentUserGroups: string[]
): boolean {
  if (!isBoardFilterActive(filters)) {
    return true;
  }
  if (filters.mine && isOwnPackage(card, currentUsername)) {
    return true;
  }
  return filters.myResponsibility && isOwnResponsibilityStep(step, currentUserGroups);
}

/**
 * Derives the visible board from the unfiltered server truth, keeping every step in the result.
 *
 * @return the same lists in the same order, each with its cards reduced to the visible ones.
 */
export function filterBoardLists<C extends Pick<CardRecord, 'createdByUsername'>, L extends BoardFilterStep<C>>(
  lists: L[],
  filters: BoardFilterState,
  currentUsername: string | undefined,
  currentUserGroups: string[]
): L[] {
  if (!isBoardFilterActive(filters)) {
    return lists;
  }
  return lists.map((list) => ({
    ...list,
    cards: list.cards.filter((card) => isCardVisible(card, list, filters, currentUsername, currentUserGroups))
  }));
}

export function countBoardCards<C, L extends BoardFilterStep<C>>(lists: L[] | null | undefined): number {
  return (lists ?? []).reduce((total, list) => total + list.cards.length, 0);
}
