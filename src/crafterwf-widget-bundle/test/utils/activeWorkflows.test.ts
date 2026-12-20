import { createIntl } from 'react-intl';
import { of } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vite-plus/test';

const mocks = vi.hoisted(() => ({
  getWorkflow: vi.fn(),
  createPackage: vi.fn(),
  attachContent: vi.fn(),
  fetchSandboxItem: vi.fn(),
  openWorkflowBoard: vi.fn(),
  showStudioErrorSnack: vi.fn()
}));
vi.mock('../../src/api/adminApi', () => ({ getWorkflow: mocks.getWorkflow }));
vi.mock('../../src/api/workflowApi', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  createPackage: mocks.createPackage,
  attachContent: mocks.attachContent
}));
vi.mock('@craftercms/studio-ui/services/content', () => ({ fetchSandboxItem: mocks.fetchSandboxItem }));
vi.mock('../../src/utils/openWorkflowBoard', () => ({ openWorkflowBoard: mocks.openWorkflowBoard }));
vi.mock('../../src/utils/showStudioErrorSnack', () => ({ showStudioErrorSnack: mocks.showStudioErrorSnack }));

import { ContentPackageWithComments } from '../../src/api/workflowApi';
import { groupPackagesByWorkflow, startWorkflowPackageForContent } from '../../src/utils/activeWorkflows';

const { formatMessage } = createIntl({ locale: 'en' });

const NO_CONTENT = 'The step action could not publish because the package contains no publishable content.';

function pkg(id: string, workflowId?: string, workflowName?: string): ContentPackageWithComments {
  return { workflowPackageId: id, workflowId, workflowName, title: id, comments: [] };
}

describe('groupPackagesByWorkflow', () => {
  it('groups packages by workflow id, keeping their order within a group', () => {
    const groups = groupPackagesByWorkflow(
      [pkg('p1', 'wf1', 'Editorial'), pkg('p2', 'wf2', 'Legal'), pkg('p3', 'wf1', 'Editorial')],
      'Unknown workflow'
    );
    expect(groups.map((group) => [group.workflowId, group.packages.map((item) => item.workflowPackageId)])).toEqual([
      ['wf1', ['p1', 'p3']],
      ['wf2', ['p2']]
    ]);
  });

  it('sorts the groups by workflow name', () => {
    const groups = groupPackagesByWorkflow([pkg('p1', 'wf1', 'Legal'), pkg('p2', 'wf2', 'Editorial')], 'Unknown');
    expect(groups.map((group) => group.workflowName)).toEqual(['Editorial', 'Legal']);
  });

  it('collects packages without workflow id in the group unknown', () => {
    const groups = groupPackagesByWorkflow([pkg('p1'), pkg('p2')], 'Unknown workflow');
    expect(groups).toHaveLength(1);
    expect(groups[0].workflowId).toBe('unknown');
    expect(groups[0].packages).toHaveLength(2);
  });

  it('shows the fallback name for a package without workflow name', () => {
    expect(groupPackagesByWorkflow([pkg('p1', 'wf1')], 'Unknown workflow')[0].workflowName).toBe('Unknown workflow');
  });

  it('names the group after its first package', () => {
    const groups = groupPackagesByWorkflow([pkg('p1', 'wf1'), pkg('p2', 'wf1', 'Editorial')], 'Unknown workflow');
    expect(groups[0].workflowName).toBe('Unknown workflow');
  });

  it('returns no group without packages', () => {
    expect(groupPackagesByWorkflow([], 'Unknown workflow')).toEqual([]);
  });
});

describe('startWorkflowPackageForContent', () => {
  const dispatch = vi.fn();
  const workflow = { id: 'editorial', name: 'Editorial' };
  const contentPath = '/site/website/about/index.xml';

  beforeEach(() => {
    vi.resetAllMocks();
    mocks.getWorkflow.mockReturnValue(
      of({
        workflow: { id: 'editorial', name: 'Editorial' },
        steps: [{ id: 'publish', name: 'Publish', position: 1000 }]
      })
    );
    mocks.fetchSandboxItem.mockReturnValue(of({ label: 'About' }));
    mocks.attachContent.mockReturnValue(of({ id: 'a1', name: 'About', url: contentPath }));
  });

  function start() {
    return startWorkflowPackageForContent(dispatch as never, 'site', contentPath, workflow as never, formatMessage);
  }

  it('shows the message of a failed step action and still opens the board on the new package', async () => {
    mocks.createPackage.mockReturnValue(
      of({ id: 'p1', workflowStepId: 'publish', stepActionError: { code: 'STEP_ACTION_NO_CONTENT', params: {} } })
    );

    await start();

    expect(mocks.showStudioErrorSnack).toHaveBeenCalledWith(NO_CONTENT);
    expect(mocks.attachContent).toHaveBeenCalled();
    expect(mocks.openWorkflowBoard).toHaveBeenCalledWith(dispatch, 'Editorial', {
      workflowId: 'editorial',
      openPackageId: 'p1'
    });
  });

  it('shows no message when the step action succeeded', async () => {
    mocks.createPackage.mockReturnValue(of({ id: 'p1', workflowStepId: 'publish' }));

    await start();

    expect(mocks.showStudioErrorSnack).not.toHaveBeenCalled();
    expect(mocks.openWorkflowBoard).toHaveBeenCalled();
  });
});
