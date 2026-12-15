import { describe, expect, it } from 'vitest';

import { ContentPackageWithComments } from '../../../crafterwf-widget-bundle/api/workflowApi';
import { groupPackagesByWorkflow } from '../../../crafterwf-widget-bundle/utils/activeWorkflows';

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
