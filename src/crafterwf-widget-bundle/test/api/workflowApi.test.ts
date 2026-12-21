import { createIntl } from 'react-intl';
import { firstValueFrom, of } from 'rxjs';
import { describe, expect, it, vi } from 'vite-plus/test';

const ajax = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn(), postJSON: vi.fn() }));
vi.mock('@craftercms/studio-ui/utils/ajax', () => ajax);

import de from '../../src/i18n/translations/de.json';
import { PLUGIN_SERVICE_BASE } from '../../src/api/pluginApi';
import {
  archiveComment,
  attachContent,
  BoardApiResponse,
  BoardView,
  createContentComment,
  createPackage,
  createPackageComment,
  findPackagesByContentPath,
  getStepActionFailureMessage,
  isListDropAllowedForDraggedPackage,
  isListMoveBlockedForPackage,
  isTransitionMoveAllowed,
  listComments,
  listPackageComments,
  loadPackageDetails,
  mapBoardResponse,
  movePackage,
  removeAttachment,
  removePackage,
  resolveComment,
  updatePackageDescription,
  updatePackageDueOn,
  updatePackageTitle
} from '../../src/api/workflowApi';

const { formatMessage } = createIntl({ locale: 'en' });

const TRANSITION_BLOCKED = 'Packages cannot be moved directly to that step.';
const NOT_RESPONSIBLE = 'You are not responsible for this step and cannot move packages out of it.';
const CONTENT_BLOCKED = 'The content /site/website/article/index.xml is not allowed in that step.';
const NO_CONTENT = 'The step action could not publish because the package contains no publishable content.';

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
  it('does not block a step without rules', () => {
    expect(isListMoveBlockedForPackage(list('s'), article, formatMessage)).toEqual({
      blocked: false,
      message: undefined
    });
  });

  it('does not block by the responsible roles of the target step', () => {
    expect(
      isListMoveBlockedForPackage(list('s', { responsibleRoles: ['reviewer'] }), article, formatMessage).blocked
    ).toBe(false);
  });

  it('blocks by the content rule with the translated reason', () => {
    const step = list('s', { contentRule: { mode: 'any', pathPatterns: ['/static-assets/**'], contentTypes: [] } });
    expect(isListMoveBlockedForPackage(step, article, formatMessage)).toEqual({
      blocked: true,
      message: CONTENT_BLOCKED
    });
  });

  it('fills missing rule lists and package fields', () => {
    const step = list('s', { contentRule: { mode: 'any' } as BoardList['contentRule'] });
    expect(isListMoveBlockedForPackage(step, {}, formatMessage).blocked).toBe(false);
  });
});

describe('isListDropAllowedForDraggedPackage', () => {
  const contentBlockingTarget = list('s2', {
    contentRule: { mode: 'any', pathPatterns: ['/static-assets/**'], contentTypes: [] }
  });
  const reviewStep = list('s1', { responsibleRoles: ['reviewer'], transitionStepIds: ['s2'] });

  it('allows a drop without a source step', () => {
    expect(isListDropAllowedForDraggedPackage(undefined, contentBlockingTarget, article, [], formatMessage)).toEqual({
      allowed: true
    });
  });

  it('allows a drop within the same step regardless of responsibility and rules', () => {
    expect(isListDropAllowedForDraggedPackage(reviewStep, reviewStep, article, ['author'], formatMessage)).toEqual({
      allowed: true
    });
  });

  it('allows a responsible user to move on into an allowed step', () => {
    expect(isListDropAllowedForDraggedPackage(reviewStep, list('s2'), article, ['reviewer'], formatMessage)).toEqual({
      allowed: true
    });
  });

  it('refuses a user who is not responsible for the source step', () => {
    expect(isListDropAllowedForDraggedPackage(reviewStep, list('s2'), article, ['author'], formatMessage)).toEqual({
      allowed: false,
      message: NOT_RESPONSIBLE
    });
  });

  it('reports the missing responsibility before a transition the source step excludes', () => {
    expect(isListDropAllowedForDraggedPackage(reviewStep, list('s3'), article, ['author'], formatMessage)).toEqual({
      allowed: false,
      message: NOT_RESPONSIBLE
    });
  });

  it('refuses a responsible user a step the transitions exclude', () => {
    expect(isListDropAllowedForDraggedPackage(reviewStep, list('s3'), article, ['reviewer'], formatMessage)).toEqual({
      allowed: false,
      message: TRANSITION_BLOCKED
    });
  });

  it('lets everybody move on out of a step without responsible roles', () => {
    const source = list('s1', { responsibleRoles: [] });
    expect(isListDropAllowedForDraggedPackage(source, list('s2'), article, [], formatMessage)).toEqual({
      allowed: true
    });
  });

  it('allows a drop into a step whose responsible roles the user lacks', () => {
    const target = list('s2', { responsibleRoles: ['publisher'] });
    expect(isListDropAllowedForDraggedPackage(list('s1'), target, article, ['author'], formatMessage)).toEqual({
      allowed: true
    });
  });

  it('checks the transition before the content rule', () => {
    const source = list('s1', { transitionStepIds: ['s3'] });
    expect(isListDropAllowedForDraggedPackage(source, contentBlockingTarget, article, [], formatMessage)).toEqual({
      allowed: false,
      message: TRANSITION_BLOCKED
    });
  });

  it('refuses a drop the content rule blocks', () => {
    expect(isListDropAllowedForDraggedPackage(list('s1'), contentBlockingTarget, article, [], formatMessage)).toEqual({
      allowed: false,
      message: CONTENT_BLOCKED
    });
  });
});

describe('mapBoardResponse', () => {
  const response: BoardApiResponse = {
    currentUser: { username: 'author', roles: ['author'] },
    workflow: { id: 'wf1', name: 'Editorial' },
    workflowSteps: [
      {
        id: 's1',
        name: 'Draft',
        position: 0,
        color: 'green',
        actionType: 'publish_live',
        allowAddPackage: true,
        responsibleRoles: ['author'],
        contentRule: { mode: 'any', pathPatterns: ['/site/**'], contentTypes: [] },
        transitionStepIds: ['s2'],
        workflowPackages: [
          {
            id: 'p1',
            title: 'Spring campaign',
            description: 'All pages',
            position: 0,
            coverColor: 'red',
            createdBy: { username: 'author', firstName: 'Alex', lastName: 'Author' },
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
    expect(board.currentUserRoles).toEqual(['author']);
  });

  it('maps a fully configured step', () => {
    const { cards, ...step } = board.lists[0];
    expect(step).toEqual({
      id: 's1',
      name: 'Draft',
      color: 'green',
      actionType: 'publish_live',
      allowAddPackage: true,
      responsibleRoles: ['author'],
      contentRule: { mode: 'any', pathPatterns: ['/site/**'], contentTypes: [] },
      transitionStepIds: ['s2']
    });
    expect(cards).toEqual([
      {
        id: 'p1',
        name: 'Spring campaign',
        desc: 'All pages',
        dueOn: '2026-12-20T09:30:00Z',
        createdBy: { username: 'author', firstName: 'Alex', lastName: 'Author' },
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
    expect(step.responsibleRoles).toEqual([]);
    expect(step.contentRule).toEqual({ mode: 'all', pathPatterns: [], contentTypes: [] });
    expect(step.transitionStepIds).toEqual([]);
    expect(step.cards[0]).toMatchObject({
      desc: '',
      createdBy: null,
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
    expect(anonymous.currentUserRoles).toEqual([]);
  });
});

describe('getStepActionFailureMessage', () => {
  const steps = [
    { id: 's1', name: 'Review' },
    { id: 's2', name: 'Publish' }
  ];
  const noContent = { code: 'STEP_ACTION_NO_CONTENT', params: { workflowStepId: 's2' } };

  it('returns null without a result', () => {
    expect(getStepActionFailureMessage(undefined, formatMessage, steps)).toBeNull();
  });

  it('returns null for a successful result', () => {
    expect(getStepActionFailureMessage({ id: 'p1', workflowStepId: 's2' }, formatMessage, steps)).toBeNull();
  });

  it('returns the message of the code when the package stayed where the action failed', () => {
    const result = { id: 'p1', workflowStepId: 's2', reverted: false, stepActionError: noContent };

    expect(getStepActionFailureMessage(result, formatMessage, steps)).toBe(NO_CONTENT);
  });

  it('names the step the package went back to', () => {
    const result = { id: 'p1', workflowStepId: 's1', reverted: true, stepActionError: noContent };

    expect(getStepActionFailureMessage(result, formatMessage, steps)).toBe(
      `${NO_CONTENT} The package is back in step “Review”.`
    );
  });

  it('names the previous step when the board does not know the step the package went back to', () => {
    const result = { id: 'p1', workflowStepId: 'gone', reverted: true, stepActionError: noContent };

    expect(getStepActionFailureMessage(result, formatMessage)).toBe(
      `${NO_CONTENT} The package is back in the previous step.`
    );
  });

  it('shows the German message with the step the package went back to', () => {
    const german = createIntl({ locale: 'de', messages: de });
    const result = {
      id: 'p1',
      workflowStepId: 's1',
      reverted: true,
      stepActionError: { code: 'STEP_ACTION_LOOP', params: { workflowStepId: 's2' } }
    };

    expect(getStepActionFailureMessage(result, german.formatMessage, steps)).toBe(
      'Die Schritt-Aktionen wurden angehalten, weil der Workflow das Paket immer wieder zwischen denselben Schritten ' +
        'weiterschickt. Das Paket liegt wieder im Schritt „Review“.'
    );
  });

  it.each([
    [
      { code: 'MOVE_TRANSITION_NOT_ALLOWED', params: { workflowStepId: 's2' } },
      'Packages cannot be moved directly to that step.'
    ],
    [
      { code: 'MOVE_CONTENT_NOT_ALLOWED', params: { workflowStepId: 's2', contentPath: '/site/a.xml' } },
      'The content /site/a.xml is not allowed in that step.'
    ]
  ])('returns the message of a blocked move %j without naming a step', (moveBlocked, expected) => {
    const result = { id: 'p1', workflowStepId: 's1', moveBlocked };

    expect(getStepActionFailureMessage(result, formatMessage, steps)).toBe(expected);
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
    ajax.postJSON.mockReturnValue(envelope({ id: 'p1', removed: true }));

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

  it('renames a package with a JSON body and returns the plain result', async () => {
    ajax.postJSON.mockReturnValue(envelope({ id: 'p1', title: 'Renamed' }));

    const result = await firstValueFrom(updatePackageTitle('site', 'p1', 'Renamed'));

    expect(result).toEqual({ id: 'p1', title: 'Renamed' });
    expect(ajax.postJSON).toHaveBeenCalledWith(url('workflow-package/update-title'), {
      workflowPackageId: 'p1',
      title: 'Renamed'
    });
  });

  it('sends an empty description to clear it', async () => {
    ajax.postJSON.mockReturnValue(envelope({ id: 'p1', description: '' }));

    await firstValueFrom(updatePackageDescription('site', 'p1', ''));

    expect(ajax.postJSON).toHaveBeenCalledWith(url('workflow-package/update-description'), {
      workflowPackageId: 'p1',
      description: ''
    });
  });

  it.each([['2026-12-20T09:30:00.000Z'], [null]])('sends the due date %j in the JSON body', async (dueOn) => {
    ajax.postJSON.mockReturnValue(envelope({ id: 'p1', dueOn }));

    await firstValueFrom(updatePackageDueOn('site', 'p1', dueOn));

    expect(ajax.postJSON).toHaveBeenCalledWith(url('workflow-package/update-due-on'), {
      workflowPackageId: 'p1',
      dueOn
    });
  });

  it('loads the attachments of a package with GET', async () => {
    ajax.get.mockReturnValue(envelope({ attachments: [{ id: 'a1', name: 'Home', url: '/site/website/index.xml' }] }));

    const result = await firstValueFrom(loadPackageDetails('site', 'p1', 'http://localhost:8080'));

    expect(result.attachments.map((attachment) => attachment.id)).toEqual(['a1']);
    expect(ajax.get).toHaveBeenCalledWith(
      `${url('workflow-package/details')}&workflowPackageId=p1&server=http%3A%2F%2Flocalhost%3A8080`
    );
  });

  it('attaches content with a JSON body', async () => {
    ajax.postJSON.mockReturnValue(envelope({ id: 'a1', name: 'Home', url: '/site/website/index.xml' }));

    const result = await firstValueFrom(attachContent('site', 'p1', '/site/website/index.xml', 'Home', ''));

    expect(result.id).toBe('a1');
    expect(ajax.postJSON).toHaveBeenCalledWith(url('workflow-package/attach-content'), {
      workflowPackageId: 'p1',
      contentPath: '/site/website/index.xml',
      displayName: 'Home',
      server: ''
    });
  });

  it('removes an attachment with a JSON body', async () => {
    ajax.postJSON.mockReturnValue(envelope({ removed: true, attachmentId: 'a1' }));

    const result = await firstValueFrom(removeAttachment('site', 'p1', 'a1'));

    expect(result).toEqual({ removed: true, attachmentId: 'a1' });
    expect(ajax.postJSON).toHaveBeenCalledWith(url('workflow-package/remove-attachment'), {
      workflowPackageId: 'p1',
      attachmentId: 'a1'
    });
  });
});

describe('comment calls', () => {
  const envelope = (result: unknown) => of({ response: { result } });
  const url = (path: string, query = '') => `${PLUGIN_SERVICE_BASE}/${path}.json?siteId=site${query}`;

  it('lists the comments of a target with GET and returns the plain result', async () => {
    ajax.get.mockReturnValue(envelope({ comments: [{ id: 'c1' }] }));

    const result = await firstValueFrom(listComments('site', 'content', '/site/website/index.xml', false, true));

    expect(result).toEqual({ comments: [{ id: 'c1' }] });
    expect(ajax.get).toHaveBeenCalledWith(
      url(
        'comment/list',
        '&targetType=content&targetId=%2Fsite%2Fwebsite%2Findex.xml&includeResolved=false&includeArchived=true'
      )
    );
  });

  it('lists the comments of a package with the default filters', async () => {
    ajax.get.mockReturnValue(envelope({ comments: [] }));

    await firstValueFrom(listPackageComments('site', 'p1'));

    expect(ajax.get).toHaveBeenCalledWith(
      url('comment/list', '&targetType=workflow_package&targetId=p1&includeResolved=true&includeArchived=false')
    );
  });

  it('loads the comments and packages of a content item with GET', async () => {
    ajax.get.mockReturnValue(envelope({ contentPath: '/a.xml', contentComments: [], packages: [] }));

    const result = await firstValueFrom(findPackagesByContentPath('site', '/a.xml'));

    expect(result).toEqual({ contentPath: '/a.xml', contentComments: [], packages: [] });
    expect(ajax.get).toHaveBeenCalledWith(
      url('workflow-package/packages-by-content', '&contentPath=%2Fa.xml&includeResolved=true&includeArchived=false')
    );
  });

  it('creates a package comment with the mentions as list in the JSON body', async () => {
    ajax.postJSON.mockReturnValue(envelope({ id: 'c1' }));

    const result = await firstValueFrom(createPackageComment('site', 'p1', 'Looks good', [8, 9]));

    expect(result).toEqual({ id: 'c1' });
    expect(ajax.postJSON).toHaveBeenCalledWith(url('comment/create'), {
      targetType: 'workflow_package',
      targetId: 'p1',
      body: 'Looks good',
      mentionedUserIds: [8, 9]
    });
  });

  it('creates a content comment with an empty mention list when none is given', async () => {
    ajax.postJSON.mockReturnValue(envelope({ id: 'c2' }));

    await firstValueFrom(createContentComment('site', '/a.xml', 'Typo'));

    expect(ajax.postJSON).toHaveBeenCalledWith(url('comment/create'), {
      targetType: 'content',
      targetId: '/a.xml',
      body: 'Typo',
      mentionedUserIds: []
    });
  });

  it('resolves a comment with a JSON body', async () => {
    ajax.postJSON.mockReturnValue(envelope({ id: 'c1', resolved: true }));

    const result = await firstValueFrom(resolveComment('site', 'c1', true));

    expect(result.resolved).toBe(true);
    expect(ajax.postJSON).toHaveBeenCalledWith(url('comment/resolve'), { commentId: 'c1', resolved: true });
  });

  it('archives a comment with a JSON body', async () => {
    ajax.postJSON.mockReturnValue(envelope({ id: 'c1', archived: false }));

    await firstValueFrom(archiveComment('site', 'c1', false));

    expect(ajax.postJSON).toHaveBeenCalledWith(url('comment/archive'), { commentId: 'c1', archived: false });
  });
});
