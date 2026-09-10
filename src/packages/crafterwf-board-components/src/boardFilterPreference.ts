/**
 * Persists the board filter state per project and workflow, so that it survives a page reload.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.12
 */
import { BoardFilterState, defaultBoardFilterState } from './boardFilters';

const STORAGE_KEY = 'crafterwf:board-filters';

function storageKey(siteId?: string, workflowId?: string): string {
  return `${STORAGE_KEY}:${siteId ?? 'unknown'}:${workflowId ?? 'default'}`;
}

function isBoardFilterState(value: unknown): value is BoardFilterState {
  if (!value || typeof value !== 'object') {
    return false;
  }
  const candidate = value as Partial<BoardFilterState>;
  return typeof candidate.mine === 'boolean' && typeof candidate.myResponsibility === 'boolean';
}

/**
 * Reads the stored filter state.
 *
 * @return the stored state, or both filters off when nothing valid is stored.
 */
export function readBoardFilterState(siteId?: string, workflowId?: string): BoardFilterState {
  if (typeof window === 'undefined') {
    return defaultBoardFilterState();
  }
  try {
    const stored = window.localStorage.getItem(storageKey(siteId, workflowId));
    if (!stored) {
      return defaultBoardFilterState();
    }
    const parsed = JSON.parse(stored);
    if (!isBoardFilterState(parsed)) {
      return defaultBoardFilterState();
    }
    return { mine: parsed.mine, myResponsibility: parsed.myResponsibility };
  } catch {
    return defaultBoardFilterState();
  }
}

export function writeBoardFilterState(
  siteId: string | undefined,
  workflowId: string | undefined,
  filters: BoardFilterState
): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(storageKey(siteId, workflowId), JSON.stringify(filters));
  } catch {
    // Ignore quota / private mode errors
  }
}
