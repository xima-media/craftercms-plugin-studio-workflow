import { firstValueFrom, of } from 'rxjs';
import { describe, expect, it, vi } from 'vite-plus/test';

const ajax = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn(), postJSON: vi.fn() }));
vi.mock('@craftercms/studio-ui/utils/ajax', () => ajax);

import {
  createWorkflow,
  deleteWorkflow,
  getPublishingTargets,
  getSchemaStatus,
  getWorkflow,
  installSchema,
  listSiteRoles,
  listWorkflows,
  normalizeFlowViewport,
  saveWorkflowDefinition
} from '../../src/api/adminApi';
import { PLUGIN_SERVICE_BASE } from '../../src/api/pluginApi';

const schemaStatus = {
  installed: true,
  upToDate: true,
  version: 21,
  latestVersion: 21,
  schemaName: 'crafter-workflow'
};

describe('getSchemaStatus', () => {
  it('reads the status with GET and returns the unwrapped result', async () => {
    ajax.get.mockReturnValue(of({ response: { result: schemaStatus } }));

    expect(await firstValueFrom(getSchemaStatus('site'))).toEqual(schemaStatus);
    expect(ajax.get).toHaveBeenCalledWith(`${PLUGIN_SERVICE_BASE}/admin/schema/status.json?siteId=site`);
  });
});

describe('installSchema', () => {
  it('posts an empty JSON body with the site in the query and returns the status', async () => {
    ajax.postJSON.mockReturnValue(of({ response: { result: schemaStatus } }));

    expect(await firstValueFrom(installSchema('site'))).toEqual(schemaStatus);
    expect(ajax.postJSON).toHaveBeenCalledWith(`${PLUGIN_SERVICE_BASE}/admin/schema/install.json?siteId=site`, {});
  });
});

describe('listWorkflows', () => {
  it('reads the workflows with GET and returns the unwrapped result', async () => {
    const result = { workflows: [{ id: 'w1', name: 'Editorial', stepCount: 2, packageCount: 0 }] };
    ajax.get.mockReturnValue(of({ response: { result } }));

    expect(await firstValueFrom(listWorkflows('site'))).toEqual(result);
    expect(ajax.get).toHaveBeenCalledWith(`${PLUGIN_SERVICE_BASE}/admin/workflow/list.json?siteId=site`);
  });
});

describe('createWorkflow', () => {
  it('posts the name with the default steps as JSON and returns the new workflow', async () => {
    const detail = { workflow: { id: 'new-workflow', name: 'New Workflow' }, steps: [] };
    ajax.postJSON.mockReturnValue(of({ response: { result: detail } }));

    expect(await firstValueFrom(createWorkflow('site', 'New Workflow'))).toEqual(detail);
    expect(ajax.postJSON).toHaveBeenCalledWith(`${PLUGIN_SERVICE_BASE}/admin/workflow/create.json?siteId=site`, {
      name: 'New Workflow',
      withDefaultSteps: true
    });
  });
});

describe('getPublishingTargets', () => {
  it('reads the targets with GET and returns the unwrapped result', async () => {
    const targets = { stagingEnabled: false, targets: ['live'], live: 'live', staging: null };
    ajax.get.mockReturnValue(of({ response: { result: targets } }));

    expect(await firstValueFrom(getPublishingTargets('site'))).toEqual(targets);
    expect(ajax.get).toHaveBeenCalledWith(`${PLUGIN_SERVICE_BASE}/admin/publishing/targets.json?siteId=site`);
  });
});

describe('deleteWorkflow', () => {
  it('posts the workflow ID as JSON with the site in the query', async () => {
    ajax.postJSON.mockReturnValue(of({ response: { result: { deleted: true, workflowId: 'w1' } } }));

    const result = await firstValueFrom(deleteWorkflow('site', 'w1'));

    expect(result).toEqual({ deleted: true, workflowId: 'w1' });
    expect(ajax.postJSON).toHaveBeenCalledWith(`${PLUGIN_SERVICE_BASE}/admin/workflow/delete.json?siteId=site`, {
      workflowId: 'w1'
    });
  });
});

describe('getWorkflow', () => {
  it('reads the workflow with GET and returns the unwrapped result', async () => {
    const detail = { workflow: { id: 'w1', name: 'Editorial' }, steps: [] };
    ajax.get.mockReturnValue(of({ response: { result: detail } }));

    expect(await firstValueFrom(getWorkflow('site', 'w1'))).toEqual(detail);
    expect(ajax.get).toHaveBeenCalledWith(`${PLUGIN_SERVICE_BASE}/admin/workflow/get.json?siteId=site&workflowId=w1`);
  });
});

describe('listSiteRoles', () => {
  it('reads the roles of the site', async () => {
    ajax.get.mockReturnValue(of({ response: { result: { roles: ['admin', 'reviewer'] } } }));

    expect(await firstValueFrom(listSiteRoles('site'))).toEqual({ roles: ['admin', 'reviewer'] });
    expect(ajax.get).toHaveBeenCalledWith(`${PLUGIN_SERVICE_BASE}/admin/site-roles/list.json?siteId=site`);
  });
});

describe('saveWorkflowDefinition', () => {
  it('posts the definition as JSON with the site only in the query and the listeners at both places', async () => {
    ajax.postJSON.mockReturnValue(
      of({ response: { result: { workflow: { id: 'w1', name: 'Editorial' }, steps: [] } } })
    );
    const steps = [{ name: 'Review', responsibleRoles: ['reviewer'] }];
    const createListeners = [{ id: 'l1', contentType: '', pathRegex: '', packageNamePrefix: 'New', stepId: 'review' }];

    await firstValueFrom(
      saveWorkflowDefinition('site', 'w1', { workflow: { id: 'w1', name: 'Editorial' }, steps, createListeners })
    );

    expect(ajax.postJSON).toHaveBeenCalledWith(`${PLUGIN_SERVICE_BASE}/admin/workflow/save.json?siteId=site`, {
      workflowId: 'w1',
      workflow: { id: 'w1', name: 'Editorial', createListeners, editListeners: [] },
      steps,
      createListeners,
      editListeners: []
    });
  });
});

describe('normalizeFlowViewport', () => {
  it('keeps a valid viewport', () => {
    expect(normalizeFlowViewport({ x: 10, y: -20, zoom: 1.2 })).toEqual({ x: 10, y: -20, zoom: 1.2 });
  });

  it('converts numeric strings', () => {
    expect(normalizeFlowViewport({ x: '10', y: '-20.5', zoom: '0.8' })).toEqual({ x: 10, y: -20.5, zoom: 0.8 });
  });

  it('clamps the zoom to 0.5 and 1.75', () => {
    expect(normalizeFlowViewport({ x: 0, y: 0, zoom: 0.1 })?.zoom).toBe(0.5);
    expect(normalizeFlowViewport({ x: 0, y: 0, zoom: 4 })?.zoom).toBe(1.75);
  });

  it.each([[null], [undefined], ['viewport'], [42]])('returns null for the non-object %j', (value) => {
    expect(normalizeFlowViewport(value)).toBeNull();
  });

  it.each([
    [{ y: 0, zoom: 1 }],
    [{ x: 'left', y: 0, zoom: 1 }],
    [{ x: 0, y: Number.POSITIVE_INFINITY, zoom: 1 }],
    [{ x: 0, y: 0, zoom: 0 }],
    [{ x: 0, y: 0, zoom: -1 }]
  ])('returns null for the invalid viewport %j', (value) => {
    expect(normalizeFlowViewport(value)).toBeNull();
  });
});
