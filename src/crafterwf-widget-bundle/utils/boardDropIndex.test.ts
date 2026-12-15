import { resolveFullDropIndex } from './boardDropIndex';

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(message);
  }
}

const all = ['a', 'b', 'c', 'd', 'e'];

// No filter: the visible list is the full list, the index passes through.
assert(resolveFullDropIndex(all, all, 0, 'x') === 0, 'unfiltered drop at head');
assert(resolveFullDropIndex(all, all, 2, 'x') === 2, 'unfiltered drop in the middle');
assert(resolveFullDropIndex(all, all, 5, 'x') === 5, 'unfiltered drop at the end');

// Same list, unfiltered: the dragged card is removed from both lists first.
assert(resolveFullDropIndex(all, all, 0, 'c') === 0, 'same list moved to head');
assert(resolveFullDropIndex(all, all, 4, 'c') === 4, 'same list moved to the end');
assert(resolveFullDropIndex(all, all, 2, 'a') === 2, 'same list moved forward');

// Filtered: hidden cards in front of the anchor shift the full index.
assert(resolveFullDropIndex(all, ['c', 'e'], 0, 'x') === 2, 'drop before the first visible anchor');
assert(resolveFullDropIndex(all, ['c', 'e'], 1, 'x') === 4, 'drop before the second visible anchor');

// Filtered: behind the last visible card, hidden cards behind it stay behind.
assert(resolveFullDropIndex(all, ['a', 'c'], 2, 'x') === 3, 'drop behind the last visible card');
assert(resolveFullDropIndex(all, ['a', 'b'], 2, 'x') === 2, 'drop behind the last visible card of a prefix');

// Filtered same list.
assert(resolveFullDropIndex(all, ['b', 'd'], 0, 'd') === 1, 'filtered same list moved before the anchor');
assert(resolveFullDropIndex(all, ['b', 'd'], 1, 'b') === 3, 'filtered same list moved behind the anchor');

// A drop on the card's own visible slot is a no-op the caller has to catch, at either end of the step.
// These pin down what the resolver returns there, so the guard cannot be replaced by comparing indices.
assert(resolveFullDropIndex(all, ['a', 'c'], 0, 'a') === 1, 'own slot at the head anchors behind hidden cards');
assert(resolveFullDropIndex(all, ['c', 'e'], 1, 'e') === 3, 'own slot at the tail anchors behind hidden cards');

// Empty visible list appends to the full list.
assert(resolveFullDropIndex(all, [], 0, 'x') === 5, 'empty visible list appends');
assert(resolveFullDropIndex([], [], 0, 'x') === 0, 'empty step appends at zero');

// Out of range indices are clamped, never negative.
assert(resolveFullDropIndex(all, ['a', 'c'], 99, 'x') === 3, 'index overflow clamps to the last anchor');
assert(resolveFullDropIndex(all, ['a', 'c'], -3, 'x') === 0, 'negative index clamps to the head');

// An anchor missing from the full list falls back to the clamped input index.
assert(resolveFullDropIndex(['a', 'b'], ['z'], 0, 'x') === 0, 'unknown anchor falls back to the input index');
assert(resolveFullDropIndex(['a', 'b'], ['z'], 7, 'x') === 2, 'unknown anchor falls back clamped');

console.log('boardDropIndex tests passed');
