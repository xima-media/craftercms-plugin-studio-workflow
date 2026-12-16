import { describe, expect, it } from 'vite-plus/test';

import type { WorkflowFlowEdgePath } from '../../../src/api/adminApi';
import {
  buildQuadraticBezierPath,
  computeControlOffsetFromHandle,
  controlOffsetFromCurvature,
  defaultEdgeControlOffset,
  edgeMidpoint,
  flowEdgeKey,
  mapFlowEdgeLayoutToClientKeys,
  mapFlowEdgeLayoutToStepIds,
  parseFlowEdgeKey,
  parseTransitionEdgeId,
  perpendicularUnitVector,
  pruneFlowEdgeLayout,
  resolveEdgeControlOffset,
  resolveStoredEdgePath,
  transitionEdgeId
} from '../../../src/components/projectTools/workflowFlowEdges';

function expectPoint(actual: { x: number; y: number }, x: number, y: number) {
  expect(actual.x).toBeCloseTo(x);
  expect(actual.y).toBeCloseTo(y);
}

function expectOffset(actual: { offsetX: number; offsetY: number }, offsetX: number, offsetY: number) {
  expect(actual.offsetX).toBeCloseTo(offsetX);
  expect(actual.offsetY).toBeCloseTo(offsetY);
}

describe('edge ids and keys', () => {
  it('joins source and target into a key', () => {
    expect(flowEdgeKey('a', 'b')).toBe('a::b');
  });

  it('prefixes a transition edge id', () => {
    expect(transitionEdgeId('a', 'b')).toBe('transition::a::b');
  });

  it('parses a valid edge key', () => {
    expect(parseFlowEdgeKey('a::b')).toEqual({ sourceKey: 'a', targetKey: 'b' });
  });

  it('splits at the first separator', () => {
    expect(parseFlowEdgeKey('a::b::c')).toEqual({ sourceKey: 'a', targetKey: 'b::c' });
  });

  it.each(['a::', '::b', 'ab', ''])('rejects the key %j', (key) => {
    expect(parseFlowEdgeKey(key)).toBeNull();
  });

  it('parses a transition edge id back into its keys', () => {
    expect(parseTransitionEdgeId(transitionEdgeId('a', 'b'))).toEqual({ sourceKey: 'a', targetKey: 'b' });
  });

  it('rejects an id without the transition prefix', () => {
    expect(parseTransitionEdgeId('a::b')).toBeNull();
  });

  it('rejects a transition id with an invalid key', () => {
    expect(parseTransitionEdgeId('transition::a::')).toBeNull();
  });
});

describe('edgeMidpoint', () => {
  it('lies halfway between the endpoints', () => {
    expect(edgeMidpoint(0, 0, 200, 100)).toEqual({ x: 100, y: 50 });
  });
});

describe('perpendicularUnitVector', () => {
  it('turns the edge direction by 90 degrees and normalizes it', () => {
    expectPoint(perpendicularUnitVector(0, 0, 3, 4), -0.8, 0.6);
  });

  it('returns a zero vector for an edge without length', () => {
    expectPoint(perpendicularUnitVector(5, 5, 5, 5), 0, 0);
  });
});

describe('defaultEdgeControlOffset', () => {
  const forward = defaultEdgeControlOffset(0, 0, 200, 0, false);
  const backward = defaultEdgeControlOffset(0, 0, 200, 0, true);

  it('curves a forward edge', () => {
    expect(forward.offsetY).not.toBe(0);
  });

  it('curves a backward edge', () => {
    expect(backward.offsetY).not.toBe(0);
  });

  it('curves forward and backward edges to opposite sides', () => {
    expect(Math.sign(forward.offsetY)).not.toBe(Math.sign(backward.offsetY));
  });

  it('curves a backward edge more strongly', () => {
    expect(Math.abs(backward.offsetY)).toBeGreaterThan(Math.abs(forward.offsetY));
  });
});

describe('controlOffsetFromCurvature', () => {
  it('keeps the line straight at curvature 0.25', () => {
    expectOffset(controlOffsetFromCurvature(0, 0, 100, 0, 0.25), 0, 0);
  });

  it('offsets perpendicular to the edge in proportion to its length', () => {
    expectOffset(controlOffsetFromCurvature(0, 0, 100, 0, 0.75), 0, 27.5);
  });
});

describe('computeControlOffsetFromHandle', () => {
  it('measures the handle from the edge midpoint', () => {
    const mid = edgeMidpoint(0, 0, 200, 100);
    expectOffset(computeControlOffsetFromHandle(0, 0, 200, 100, 120, 80), 120 - mid.x, 80 - mid.y);
  });
});

describe('resolveStoredEdgePath', () => {
  it('finds the stored path of an edge', () => {
    expect(resolveStoredEdgePath({ 'a::b': { offsetX: 1, offsetY: 2 } }, 'a', 'b')).toEqual({ offsetX: 1, offsetY: 2 });
  });

  it('returns undefined without a layout or entry', () => {
    expect(resolveStoredEdgePath(undefined, 'a', 'b')).toBeUndefined();
    expect(resolveStoredEdgePath({}, 'a', 'b')).toBeUndefined();
  });
});

describe('resolveEdgeControlOffset', () => {
  it('prefers stored offsets over curvature', () => {
    expect(resolveEdgeControlOffset({ offsetX: 12, offsetY: -8, curvature: 0.5 }, 0, 0, 100, 0, false)).toEqual({
      offsetX: 12,
      offsetY: -8
    });
  });

  it('derives the offset from a stored curvature', () => {
    expectOffset(resolveEdgeControlOffset({ curvature: 0.75 }, 0, 0, 100, 0, false), 0, 27.5);
  });

  it('clamps a stored curvature to 0.9', () => {
    expectOffset(resolveEdgeControlOffset({ curvature: 5 }, 0, 0, 100, 0, false), 0, 35.75);
  });

  it('falls back to the default offset without a stored path', () => {
    expect(resolveEdgeControlOffset(undefined, 0, 0, 200, 0, true)).toEqual(
      defaultEdgeControlOffset(0, 0, 200, 0, true)
    );
  });

  it('falls back to the default offset when only one offset is stored', () => {
    expect(resolveEdgeControlOffset({ offsetX: 3 }, 0, 0, 200, 0, false)).toEqual(
      defaultEdgeControlOffset(0, 0, 200, 0, false)
    );
  });
});

describe('buildQuadraticBezierPath', () => {
  const result = buildQuadraticBezierPath(0, 0, 200, 0, { offsetX: 0, offsetY: 40 });

  it('places the handle at midpoint plus offset', () => {
    expect(result.handleX).toBe(100);
    expect(result.handleY).toBe(40);
  });

  it('places the label on the handle', () => {
    expect(result.labelX).toBeCloseTo(result.handleX);
    expect(result.labelY).toBeCloseTo(result.handleY);
  });

  it('puts the control point so that the curve passes through the handle', () => {
    expect(result.path).toBe('M 0,0 Q 100,80 200,0');
  });
});

describe('mapFlowEdgeLayoutToClientKeys', () => {
  const steps = [{ clientKey: 'k1', id: 'id1' }, { clientKey: 'k2', id: 'id2' }, { clientKey: 'k3' }];

  it('maps stored step ids to client keys', () => {
    expect(mapFlowEdgeLayoutToClientKeys({ 'id1::id2': { offsetX: 1, offsetY: 2 } }, steps)).toEqual({
      'k1::k2': { offsetX: 1, offsetY: 2 }
    });
  });

  it('keeps keys that already are client keys', () => {
    expect(mapFlowEdgeLayoutToClientKeys({ 'id1::k3': { curvature: 0.5 } }, steps)).toEqual({
      'k1::k3': { curvature: 0.5 }
    });
  });

  it('drops edges to unknown steps, invalid keys and empty values', () => {
    expect(
      mapFlowEdgeLayoutToClientKeys(
        // A stored layout is untrusted JSON, so a null entry has to be dropped despite the declared type.
        {
          'id1::gone': { offsetX: 1, offsetY: 1 },
          broken: { offsetX: 1 },
          'k1::k2': null as unknown as WorkflowFlowEdgePath
        },
        steps
      )
    ).toEqual({});
  });

  it('returns an empty layout without a layout', () => {
    expect(mapFlowEdgeLayoutToClientKeys(undefined, steps)).toEqual({});
  });
});

describe('mapFlowEdgeLayoutToStepIds', () => {
  const steps = [{ clientKey: 'k1', id: 'id1' }, { clientKey: 'k2' }];

  it('maps client keys to step ids and keeps keys of unsaved steps', () => {
    expect(mapFlowEdgeLayoutToStepIds({ 'k1::k2': { offsetX: 1, offsetY: 2 } }, steps)).toEqual({
      'id1::k2': { offsetX: 1, offsetY: 2 }
    });
  });

  it('drops invalid keys', () => {
    expect(mapFlowEdgeLayoutToStepIds({ broken: { offsetX: 1 } }, steps)).toEqual({});
  });
});

describe('pruneFlowEdgeLayout', () => {
  it('drops every edge touching the removed step and invalid keys', () => {
    const layout = { 'a::b': { curvature: 0.1 }, 'b::c': { curvature: 0.2 }, 'a::c': { curvature: 0.3 }, broken: {} };
    expect(pruneFlowEdgeLayout(layout, 'b')).toEqual({ 'a::c': { curvature: 0.3 } });
  });
});
