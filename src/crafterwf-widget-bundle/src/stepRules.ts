/**
 * Responsible roles and content rule of a workflow step: who may move packages out of the step and which packages the
 * step accepts, with the checks the board runs while a package is dragged.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */

import { MessageDescriptor } from 'react-intl';

import { MOVE_CONTENT_NOT_ALLOWED_MESSAGE } from './api/pluginErrorMessages';

export type StepContentRuleMode = 'all' | 'any';

export interface StepContentRule {
  mode: StepContentRuleMode;
  pathPatterns: string[];
  contentTypes: string[];
}

/** Outcome of a rule check, with the reason to show the user when the move is refused. */
export interface StepMoveEvaluation {
  allowed: boolean;
  message?: MessageDescriptor;
  /** Values the message needs, the refused content path under `contentPath`. */
  values?: Record<string, string>;
}

export function defaultContentRule(): StepContentRule {
  return { mode: 'all', pathPatterns: [], contentTypes: [] };
}

function normalizePath(path: string): string {
  const trimmed = path.trim();
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
}

export function pathMatchesPattern(path: string, pattern: string): boolean {
  const normalizedPath = normalizePath(path);
  const p = pattern.trim();
  if (!p) {
    return false;
  }
  if (p === '*' || p === '**' || p === '/*') {
    return true;
  }
  const normalizedPattern = normalizePath(p);
  if (normalizedPattern.endsWith('/**')) {
    const prefix = normalizedPattern.slice(0, -3);
    return normalizedPath === prefix || normalizedPath.startsWith(`${prefix}/`);
  }
  if (normalizedPattern.endsWith('/*')) {
    const prefix = normalizedPattern.slice(0, -2);
    if (normalizedPath === prefix) {
      return true;
    }
    if (!normalizedPath.startsWith(`${prefix}/`)) {
      return false;
    }
    const remainder = normalizedPath.slice(prefix.length + 1);
    return !remainder.includes('/');
  }
  if (normalizedPattern.includes('*')) {
    const regex = normalizedPattern
      .replace(/\\/g, '\\\\')
      .replace(/\./g, '\\.')
      .replace(/\*\*/g, '<<DOUBLESTAR>>')
      .replace(/\*/g, '[^/]*')
      .replace(/<<DOUBLESTAR>>/g, '.*');
    return new RegExp(`^${regex}$`).test(normalizedPath);
  }
  return normalizedPath === normalizedPattern || normalizedPath.startsWith(`${normalizedPattern}/`);
}

function pathMatchesAny(path: string, patterns: string[]): boolean {
  return patterns.some((pattern) => pathMatchesPattern(path, pattern));
}

function contentTypeMatches(contentType: string, configured: string): boolean {
  return contentType === configured || contentType.endsWith(configured);
}

/**
 * Tells whether a step has its own responsibility, which limits who may move packages out of it.
 *
 * @param responsibleRoles the step's responsible roles, undefined for none
 * @returns true when at least one role is responsible
 */
export function hasResponsibleRoles(responsibleRoles?: string[]): boolean {
  return (responsibleRoles?.length ?? 0) > 0;
}

/**
 * Tells whether a user is responsible for a step, that is has one of its responsible roles, compared case-insensitively
 * as the server does.
 *
 * @param responsibleRoles the step's responsible roles, undefined for none
 * @param userRoles the user's roles in the site
 * @returns true when the roles share one, false for a step without responsible roles
 */
export function isResponsibleForStep(responsibleRoles: string[] | undefined, userRoles: string[]): boolean {
  if (!hasResponsibleRoles(responsibleRoles)) {
    return false;
  }
  const userSet = new Set(userRoles.map((role) => role.toLowerCase()));
  return responsibleRoles!.some((role) => userSet.has(role.toLowerCase()));
}

/**
 * Checks a package's content against a content rule like the server does: each path has to match a path pattern or
 * its content type one of the configured types, unless the rule is `all` or names neither.
 *
 * @param rule the step's content rule, undefined for none
 * @param contentPaths the paths of the package's content
 * @param contentTypes the content type per path, at the same position
 * @returns allowed, or refused with the `MOVE_CONTENT_NOT_ALLOWED` message and the first refused path as `contentPath`
 */
export function evaluateContentRule(
  rule: StepContentRule | undefined,
  contentPaths: string[],
  contentTypes: string[]
): StepMoveEvaluation {
  const mode = rule?.mode ?? 'all';
  if (mode === 'all') {
    return { allowed: true };
  }
  const patterns = rule?.pathPatterns ?? [];
  const types = rule?.contentTypes ?? [];
  if (!patterns.length && !types.length) {
    return { allowed: true };
  }
  if (!contentPaths.length) {
    return { allowed: true };
  }
  for (let i = 0; i < contentPaths.length; i += 1) {
    const path = contentPaths[i];
    const type = contentTypes[i] || '';
    const pathMatch = patterns.length ? pathMatchesAny(path, patterns) : false;
    const typeMatch = types.length && type ? types.some((configured) => contentTypeMatches(type, configured)) : false;
    if (!pathMatch && !typeMatch) {
      return { allowed: false, message: MOVE_CONTENT_NOT_ALLOWED_MESSAGE, values: { contentPath: path } };
    }
  }
  return { allowed: true };
}

/**
 * Checks whether the target step accepts a package, which only its content rule decides.
 *
 * @param contentRule the target step's content rule, undefined for none
 * @param contentPaths the paths of the package's content
 * @param contentTypes the content type per path, at the same position
 * @returns allowed, or refused with the reason to show and its values
 */
export function evaluateStepMove(
  contentRule: StepContentRule | undefined,
  contentPaths: string[],
  contentTypes: string[]
): StepMoveEvaluation {
  return evaluateContentRule(contentRule, contentPaths, contentTypes);
}

export function hasConfiguredContentRule(rule?: StepContentRule): boolean {
  const normalized = rule ?? defaultContentRule();
  return normalized.mode === 'any' && (normalized.pathPatterns.length > 0 || normalized.contentTypes.length > 0);
}
