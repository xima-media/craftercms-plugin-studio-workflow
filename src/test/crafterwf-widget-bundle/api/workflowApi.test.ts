import { createIntl } from 'react-intl';
import { describe, expect, it } from 'vitest';

import {
  BoardApiResponse,
  BoardView,
  extractPackageActionResult,
  getPackageActionFailureMessage,
  getStepActionFailureMessage,
  isListDropAllowedForDraggedPackage,
  isListMoveBlockedForPackage,
  isTransitionMoveAllowed,
  mapBoardResponse
} from '../../../crafterwf-widget-bundle/api/workflowApi';

const { formatMessage } = createIntl({ locale: 'en' });

const TRANSITION_BLOCKED = 'Packages cannot be moved directly to that step';
const ROLE_BLOCKED = 'Your role is not allowed to move packages into this step';
const CONTENT_BLOCKED = 'Content associated with package not allowed in Step';
const STEP_ACTION_FAILED = 'The step action failed. The package was moved back to the previous step.';

type BoardList = BoardView['lists'][number];

function list(id: string, overrides: Partial<BoardList> = {}): BoardList {
  return { id, name: id, cards: [], ...overrides };
}

const article = { contentPaths: ['/site/website/article/index.xml'], contentTypes: ['/page/article'] };

describe('isTransitionMoveAllowed', () => {
  it('allows every target without configured transitions', () => {
    expect(isTransitionMoveAllowed({ transitionStepIds: [] }, 's2', formatMessage)).toEqual({ allowed: true });
    expect(isTransitionMoveAllowed({}, 's2', formatMessage)).toEqual({ allowed: true });
  });

  it('allows a configured target', () => {
    expect(isTransitionMoveAllowed({ transitionStepIds: ['s2', 's3'] }, 's3', formatMessage)).toEqual({
      allowed: true
    });
  });

  it('refuses any other target with the translated reason', () => {
    expect(isTransitionMoveAllowed({ transitionStepIds: ['s2'] }, 's3', formatMessage)).toEqual({
      allowed: false,
      message: TRANSITION_BLOCKED
    });
  });
});

describe('isListMoveBlockedForPackage', () => {
  it('lets the server flag win over the rules, with the server reason as is', () => {
    expect(
      isListMoveBlockedForPackage(
        list('s', { moveBlocked: true, moveBlockedMessage: 'Locked by server' }),
        article,
        [],
        formatMessage
      )
    ).toEqual({ blocked: true, message: 'Locked by server' });
  });

  it('does not block a step without rules', () => {
    expect(isListMoveBlockedForPackage(list('s'), article, [], formatMessage)).toEqual({
      blocked: false,
      message: undefined
    });
  });

  it('blocks by the role rule with the translated reason', () => {
    const step = list('s', { roleRule: { mode: 'include', roles: ['reviewers'] } });
    expect(isListMoveBlockedForPackage(step, article, ['authors'], formatMessage)).toEqual({
      blocked: true,
      message: ROLE_BLOCKED
    });
  });

  it('blocks by the content rule with the translated reason', () => {
    const step = list('s', { contentRule: { mode: 'any', pathPatterns: ['/static-assets/**'], contentTypes: [] } });
    expect(isListMoveBlockedForPackage(step, article, [], formatMessage)).toEqual({
      blocked: true,
      message: CONTENT_BLOCKED
    });
  });

  it('treats an unknown role rule mode as mode all', () => {
    const step = list('s', { roleRule: { mode: 'other' as 'all', roles: ['reviewers'] } });
    expect(isListMoveBlockedForPackage(step, article, ['authors'], formatMessage).blocked).toBe(false);
  });

  it('fills missing rule lists and package fields', () => {
    const step = list('s', { contentRule: { mode: 'any' } as BoardList['contentRule'] });
    expect(isListMoveBlockedForPackage(step, {}, [], formatMessage).blocked).toBe(false);
  });
});

describe('isListDropAllowedForDraggedPackage', () => {
  const blockingTarget = list('s2', { roleRule: { mode: 'include', roles: ['reviewers'] } });

  it('allows a drop without a source step', () => {
    expect(isListDropAllowedForDraggedPackage(undefined, blockingTarget, article, [], formatMessage)).toEqual({
      allowed: true
    });
  });

  it('allows a drop within the same step regardless of its rules', () => {
    expect(isListDropAllowedForDraggedPackage(blockingTarget, blockingTarget, article, [], formatMessage)).toEqual({
      allowed: true
    });
  });

  it('checks the transition before the target rules', () => {
    const source = list('s1', { transitionStepIds: ['s3'] });
    expect(isListDropAllowedForDraggedPackage(source, blockingTarget, article, [], formatMessage)).toEqual({
      allowed: false,
      message: TRANSITION_BLOCKED
    });
  });

  it('refuses a drop the target rules block', () => {
    expect(isListDropAllowedForDraggedPackage(list('s1'), blockingTarget, article, ['authors'], formatMessage)).toEqual(
      {
        allowed: false,
        message: ROLE_BLOCKED
      }
    );
  });

  it('allows a drop that transition and rules allow', () => {
    const source = list('s1', { transitionStepIds: ['s2'] });
    expect(isListDropAllowedForDraggedPackage(source, blockingTarget, article, ['reviewers'], formatMessage)).toEqual({
      allowed: true
    });
  });
});

describe('mapBoardResponse', () => {
  const response: BoardApiResponse = {
    currentUser: { username: 'author', groups: ['authors'] },
    workflow: { id: 'wf1', name: 'Editorial' },
    workflowSteps: [
      {
        id: 's1',
        name: 'Draft',
        position: 0,
        color: 'green',
        actionType: 'publish_live',
        allowAddPackage: true,
        roleRule: { mode: 'include', roles: ['authors'] },
        contentRule: { mode: 'any', pathPatterns: ['/site/**'], contentTypes: [] },
        transitionStepIds: ['s2'],
        workflowPackages: [
          {
            id: 'p1',
            title: 'Spring campaign',
            description: 'All pages',
            position: 0,
            coverColor: 'red',
            status: 'active',
            createdByUsername: 'author',
            attachmentCount: 2,
            commentCount: 3,
            dueOn: '2026-12-20T09:30:00Z',
            contentPaths: ['/site/website/index.xml'],
            contentTypes: ['/page/home']
          }
        ]
      },
      {
        id: 's2',
        name: 'Review',
        position: 1,
        workflowPackages: [
          { id: 'p2', title: 'Bare', position: 0, status: 'active', attachmentCount: 0, commentCount: 0 }
        ]
      }
    ]
  };

  const board = mapBoardResponse(response);

  it('maps workflow and current user', () => {
    expect(board.board).toEqual({ id: 'wf1', name: 'Editorial', url: null });
    expect(board.currentUsername).toBe('author');
    expect(board.currentUserGroups).toEqual(['authors']);
  });

  it('maps a fully configured step', () => {
    const { cards, ...step } = board.lists[0];
    expect(step).toEqual({
      id: 's1',
      name: 'Draft',
      color: 'green',
      actionType: 'publish_live',
      allowAddPackage: true,
      roleRule: { mode: 'include', roles: ['authors'] },
      contentRule: { mode: 'any', pathPatterns: ['/site/**'], contentTypes: [] },
      transitionStepIds: ['s2']
    });
    expect(cards).toEqual([
      {
        id: 'p1',
        name: 'Spring campaign',
        desc: 'All pages',
        dueOn: '2026-12-20T09:30:00Z',
        createdByUsername: 'author',
        url: null,
        cover: { color: 'red' },
        badges: { attachments: 2, comments: 3 },
        contentPaths: ['/site/website/index.xml'],
        contentTypes: ['/page/home']
      }
    ]);
  });

  it('fills defaults for a bare step and package', () => {
    const step = board.lists[1];
    expect(step.actionType).toBe('none');
    expect(step.allowAddPackage).toBe(false);
    expect(step.roleRule).toEqual({ mode: 'all', roles: [] });
    expect(step.contentRule).toEqual({ mode: 'all', pathPatterns: [], contentTypes: [] });
    expect(step.transitionStepIds).toEqual([]);
    expect(step.cards[0]).toMatchObject({
      desc: '',
      cover: { color: 'blue' },
      badges: { attachments: 0, comments: 0 },
      contentPaths: [],
      contentTypes: []
    });
  });

  it('keeps the step order', () => {
    expect(board.lists.map((step) => step.id)).toEqual(['s1', 's2']);
  });

  it('works without a current user', () => {
    const anonymous = mapBoardResponse({ ...response, currentUser: undefined });
    expect(anonymous.currentUsername).toBeUndefined();
    expect(anonymous.currentUserGroups).toEqual([]);
  });
});

describe('extractPackageActionResult', () => {
  it('returns undefined without a response body', () => {
    expect(extractPackageActionResult(undefined)).toBeUndefined();
    expect(extractPackageActionResult({})).toBeUndefined();
    expect(extractPackageActionResult({ response: 'text' })).toBeUndefined();
  });

  it('returns the result of the body', () => {
    expect(extractPackageActionResult({ response: { result: { workflowStepId: 's2' } } })).toEqual({
      workflowStepId: 's2'
    });
  });

  it('returns the result of a doubly wrapped body', () => {
    expect(extractPackageActionResult({ response: { response: { result: { workflowStepId: 's2' } } } })).toEqual({
      workflowStepId: 's2'
    });
  });

  it('returns the body itself without a result', () => {
    expect(extractPackageActionResult({ response: { workflowStepId: 's2' } })).toEqual({ workflowStepId: 's2' });
  });

  it('prefers a nested step action result anywhere in the body', () => {
    const stepAction = { stepActionFailed: true, stepActionMessage: 'Publishing failed' };
    expect(extractPackageActionResult({ response: { result: { package: { id: 'p1' }, stepAction } } })).toBe(
      stepAction
    );
  });

  it('recognizes snake_case step action results', () => {
    const stepAction = { step_action_status: 'failed' };
    expect(extractPackageActionResult({ response: { result: { nested: stepAction } } })).toBe(stepAction);
  });
});

describe('getStepActionFailureMessage', () => {
  it('returns null without a result', () => {
    expect(getStepActionFailureMessage(undefined, formatMessage)).toBeNull();
  });

  it('returns null for a successful result', () => {
    expect(getStepActionFailureMessage({ stepActionFailed: false, workflowStepId: 's2' }, formatMessage)).toBeNull();
  });

  it.each([
    [{ stepActionStatus: 'failed', stepActionMessage: ' Publishing failed ' }],
    [{ step_action_status: 'failed', step_action_message: 'Publishing failed' }],
    [{ userMessage: 'Publishing failed' }],
    [{ user_message: 'Publishing failed' }],
    [{ stepActionFailed: true, moveBlockedReason: 'Publishing failed' }],
    [{ reverted: true, message: 'Publishing failed' }]
  ])('returns the server text of %j', (result) => {
    expect(getStepActionFailureMessage(result, formatMessage)).toBe('Publishing failed');
  });

  it('prefers the step action message over the user message', () => {
    expect(
      getStepActionFailureMessage({ stepActionMessage: 'Step text', userMessage: 'User text' }, formatMessage)
    ).toBe('Step text');
  });

  it.each([[true], [1], ['true']])('accepts %j as failure flag and falls back to the generic text', (flag) => {
    expect(getStepActionFailureMessage({ stepActionFailed: flag }, formatMessage)).toBe(STEP_ACTION_FAILED);
    expect(getStepActionFailureMessage({ step_action_failed: flag }, formatMessage)).toBe(STEP_ACTION_FAILED);
  });

  it('does not treat a revert without text as failure', () => {
    expect(getStepActionFailureMessage({ reverted: true }, formatMessage)).toBeNull();
    expect(getStepActionFailureMessage({ reverted: true, message: '  ' }, formatMessage)).toBeNull();
  });
});

describe('getPackageActionFailureMessage', () => {
  it('returns null for a successful response', () => {
    expect(
      getPackageActionFailureMessage({ response: { result: { workflowStepId: 's2' } } }, formatMessage)
    ).toBeNull();
  });

  it('returns the message of the first failing nested result', () => {
    const response = {
      response: { result: { first: { stepActionFailed: false }, second: { userMessage: 'Publishing failed' } } }
    };
    expect(getPackageActionFailureMessage(response, formatMessage)).toBe('Publishing failed');
  });

  it('falls back to the plain result, for a revert with text', () => {
    expect(
      getPackageActionFailureMessage({ response: { result: { reverted: true, message: 'Moved back' } } }, formatMessage)
    ).toBe('Moved back');
  });

  it('returns the generic text for a failure without text', () => {
    expect(getPackageActionFailureMessage({ response: { result: { stepActionFailed: 'true' } } }, formatMessage)).toBe(
      STEP_ACTION_FAILED
    );
  });

  it('returns null without a response body', () => {
    expect(getPackageActionFailureMessage(undefined, formatMessage)).toBeNull();
  });
});
