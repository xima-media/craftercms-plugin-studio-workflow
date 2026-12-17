/**
 * Board filters that narrow the visible packages to the ones the signed-in user has a relation to.
 *
 * The two filters are values of a single dimension, not two independent ones, so they are combined
 * additively: a card stays visible as soon as one active filter matches it. Steps always pass through
 * unchanged, only their cards are filtered, so an empty column still shows where a package could go.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
import CardRecord from './types/CardRecord';
import { isResponsibleForStep } from './stepRules';

export interface BoardFilterState {
  /** Show packages the signed-in user created. */
  mine: boolean;
  /** Show packages sitting in a step the signed-in user is responsible for through one of its responsible roles. */
  myResponsibility: boolean;
}

/** Minimal step shape the filters read, so that they apply to any board list projection. */
export interface BoardFilterStep<C> {
  responsibleRoles?: string[];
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
 * Whether the signed-in user is responsible for the step, which a step without responsible roles never is.
 *
 * @param step the step with its responsible roles
 * @param currentUserRoles the signed-in user's roles in the site
 * @returns true when the step names one of the user's roles
 */
export function isOwnResponsibilityStep(step: { responsibleRoles?: string[] }, currentUserRoles: string[]): boolean {
  return isResponsibleForStep(step.responsibleRoles, currentUserRoles);
}

/**
 * Whether the card passes the active filters within its step.
 *
 * @returns true when no filter is active, otherwise true as soon as one active filter matches.
 */
export function isCardVisible<C extends Pick<CardRecord, 'createdByUsername'>>(
  card: C,
  step: { responsibleRoles?: string[] },
  filters: BoardFilterState,
  currentUsername: string | undefined,
  currentUserRoles: string[]
): boolean {
  if (!isBoardFilterActive(filters)) {
    return true;
  }
  if (filters.mine && isOwnPackage(card, currentUsername)) {
    return true;
  }
  return filters.myResponsibility && isOwnResponsibilityStep(step, currentUserRoles);
}

/**
 * Derives the visible board from the unfiltered server truth, keeping every step in the result.
 *
 * @returns the same lists in the same order, each with its cards reduced to the visible ones.
 */
export function filterBoardLists<C extends Pick<CardRecord, 'createdByUsername'>, L extends BoardFilterStep<C>>(
  lists: L[],
  filters: BoardFilterState,
  currentUsername: string | undefined,
  currentUserRoles: string[]
): L[] {
  if (!isBoardFilterActive(filters)) {
    return lists;
  }
  return lists.map((list) => ({
    ...list,
    cards: list.cards.filter((card) => isCardVisible(card, list, filters, currentUsername, currentUserRoles))
  }));
}

export function countBoardCards<C, L extends BoardFilterStep<C>>(lists: L[] | null | undefined): number {
  return (lists ?? []).reduce((total, list) => total + list.cards.length, 0);
}
