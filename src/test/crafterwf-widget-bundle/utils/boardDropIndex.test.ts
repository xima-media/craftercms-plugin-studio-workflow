import { describe, expect, it } from 'vitest';

import resolveFullDropIndexDefault, {
  resolveFullDropIndex
} from '../../../crafterwf-widget-bundle/utils/boardDropIndex';

const all = ['a', 'b', 'c', 'd', 'e'];

describe('resolveFullDropIndex', () => {
  it.each([
    [0, 0],
    [2, 2],
    [5, 5]
  ])('passes index %i through when nothing is filtered', (index, expected) => {
    expect(resolveFullDropIndex(all, all, index, 'x')).toBe(expected);
  });

  it.each([
    ['moved to head', 0, 'c', 0],
    ['moved to the end', 4, 'c', 4],
    ['moved forward', 2, 'a', 2]
  ])('removes the dragged card first in the same unfiltered list: %s', (_, index, dragged, expected) => {
    expect(resolveFullDropIndex(all, all, index, dragged)).toBe(expected);
  });

  it('shifts the index by hidden cards in front of the first visible anchor', () => {
    expect(resolveFullDropIndex(all, ['c', 'e'], 0, 'x')).toBe(2);
  });

  it('shifts the index by hidden cards in front of the second visible anchor', () => {
    expect(resolveFullDropIndex(all, ['c', 'e'], 1, 'x')).toBe(4);
  });

  it('keeps hidden cards behind the last visible card behind the drop', () => {
    expect(resolveFullDropIndex(all, ['a', 'c'], 2, 'x')).toBe(3);
  });

  it('drops behind the last visible card of a prefix', () => {
    expect(resolveFullDropIndex(all, ['a', 'b'], 2, 'x')).toBe(2);
  });

  it('moves a card before the anchor in a filtered same list', () => {
    expect(resolveFullDropIndex(all, ['b', 'd'], 0, 'd')).toBe(1);
  });

  it('moves a card behind the anchor in a filtered same list', () => {
    expect(resolveFullDropIndex(all, ['b', 'd'], 1, 'b')).toBe(3);
  });

  // A drop on the card's own visible slot is a no-op the caller has to catch, at either end of the step.
  // These pin down what the resolver returns there, so the guard cannot be replaced by comparing indices.
  it('anchors the own slot at the head behind hidden cards', () => {
    expect(resolveFullDropIndex(all, ['a', 'c'], 0, 'a')).toBe(1);
  });

  it('anchors the own slot at the tail behind hidden cards', () => {
    expect(resolveFullDropIndex(all, ['c', 'e'], 1, 'e')).toBe(3);
  });

  it('appends to the full list when nothing is visible', () => {
    expect(resolveFullDropIndex(all, [], 0, 'x')).toBe(5);
  });

  it('appends at zero in an empty step', () => {
    expect(resolveFullDropIndex([], [], 0, 'x')).toBe(0);
  });

  it('clamps an overflowing index to the last anchor', () => {
    expect(resolveFullDropIndex(all, ['a', 'c'], 99, 'x')).toBe(3);
  });

  it('clamps a negative index to the head', () => {
    expect(resolveFullDropIndex(all, ['a', 'c'], -3, 'x')).toBe(0);
  });

  it('falls back to the input index for an anchor missing from the full list', () => {
    expect(resolveFullDropIndex(['a', 'b'], ['z'], 0, 'x')).toBe(0);
  });

  it('falls back to the clamped input index for an anchor missing from the full list', () => {
    expect(resolveFullDropIndex(['a', 'b'], ['z'], 7, 'x')).toBe(2);
  });

  it('is also the default export', () => {
    expect(resolveFullDropIndexDefault).toBe(resolveFullDropIndex);
  });
});
