import { createIntl } from 'react-intl';
import { firstValueFrom, of } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';

const ajax = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn(), postJSON: vi.fn() }));
vi.mock('@craftercms/studio-ui/utils/ajax', () => ajax);

import { PLUGIN_SERVICE_BASE } from '../../../crafterwf-widget-bundle/api/pluginApi';
import {
  BoardApiResponse,
  BoardView,
  createPackage,
  getStepActionFailureMessage,
  isListDropAllowedForDraggedPackage,
  isListMoveBlockedForPackage,
  isTransitionMoveAllowed,
  mapBoardResponse,
  movePackage,
  removePackage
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
        workflowPackages: [{ id: 'p2', title: 'Bare', position: 0, attachmentCount: 0, commentCount: 0 }]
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

describe('package calls', () => {
  const envelope = (result: unknown) => of({ response: { result } });
  const url = (path: string) => `${PLUGIN_SERVICE_BASE}/${path}.json?siteId=site`;

  it('creates a package with a JSON body and returns the plain result', async () => {
    ajax.postJSON.mockReturnValue(envelope({ id: 'p1', workflowStepId: 's1' }));

    const result = await firstValueFrom(createPackage('site', 's1', 'Spring', '', 'blue'));

    expect(result).toEqual({ id: 'p1', workflowStepId: 's1' });
    expect(ajax.postJSON).toHaveBeenCalledWith(url('workflow-package/create'), {
      workflowStepId: 's1',
      title: 'Spring',
      description: '',
      coverColor: 'blue'
    });
  });

  it('moves a package with a JSON body', async () => {
    ajax.postJSON.mockReturnValue(envelope({ id: 'p1', removed: true, stepActionFailed: false }));

    const result = await firstValueFrom(movePackage('site', 'p1', 's2', 3));

    expect(result.removed).toBe(true);
    expect(ajax.postJSON).toHaveBeenCalledWith(url('workflow-package/move'), {
      workflowPackageId: 'p1',
      workflowStepId: 's2',
      index: 3
    });
  });

  it('removes a package with a JSON body', async () => {
    ajax.postJSON.mockReturnValue(envelope({ removed: true, workflowPackageId: 'p1' }));

    const result = await firstValueFrom(removePackage('site', 'p1'));

    expect(result).toEqual({ removed: true, workflowPackageId: 'p1' });
    expect(ajax.postJSON).toHaveBeenCalledWith(url('workflow-package/remove'), { workflowPackageId: 'p1' });
  });
});
