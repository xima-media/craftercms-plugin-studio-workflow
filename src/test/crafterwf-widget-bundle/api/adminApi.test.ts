import { firstValueFrom, of } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';

const ajax = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn(), postJSON: vi.fn() }));
vi.mock('@craftercms/studio-ui/utils/ajax', () => ajax);

import { deleteWorkflow, normalizeFlowViewport } from '../../../crafterwf-widget-bundle/api/adminApi';
import { PLUGIN_SERVICE_BASE } from '../../../crafterwf-widget-bundle/api/pluginApi';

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
