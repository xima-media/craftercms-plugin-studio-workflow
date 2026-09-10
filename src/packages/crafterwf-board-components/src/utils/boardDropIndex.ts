/**
 * Translates a drop index reported against the rendered cards into an index in the full card list.
 *
 * With a board filter active the rendered children of a droppable are a subset of the step's packages,
 * so the index `react-beautiful-dnd` reports says nothing about the position within the step. The
 * server orders packages by that index, which makes the translation a precondition for dropping at all.
 *
 * The translation is a convention, not a derivation: every full position between two visible neighbours
 * produces the same visible result, so the gesture cannot express where the card belongs relative to the
 * hidden ones. The convention is adjacency to the visible card the drop was aimed at, which means a card
 * dropped at the visible top of a step still sits behind hidden cards that precede that anchor. Whether
 * anything moved at all is not decided here but by the caller, in the rendered coordinates the drag
 * library reports. Passing the anchor card id to the server instead of an index would move the same
 * convention there and resolve it under the lock that renumbers, at the price of changing a public
 * endpoint contract.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.12
 */

function clamp(value: number, max: number): number {
  if (value < 0) {
    return 0;
  }
  return value > max ? max : value;
}

/**
 * Resolves the drop index within the full card list of the target step.
 *
 * Both input lists are read with the dragged card removed, matching how the library counts. A drop
 * behind the last visible card lands directly behind that card rather than at the end of the step, so
 * the card does not jump past hidden packages. An empty visible list appends, and an anchor that is
 * missing from the full list falls back to the clamped input index.
 *
 * @param fullCardIds all cards of the target step in board order.
 * @param visibleCardIds the rendered subset of `fullCardIds`, in the same order.
 * @param visibleDropIndex index the drag library reported, relative to the rendered cards.
 * @param draggedCardId the card being dropped, ignored in both lists.
 * @return index in `fullCardIds` after removal of the dragged card, never negative.
 */
export function resolveFullDropIndex(
  fullCardIds: string[],
  visibleCardIds: string[],
  visibleDropIndex: number,
  draggedCardId: string
): number {
  const full = fullCardIds.filter((id) => id !== draggedCardId);
  const visible = visibleCardIds.filter((id) => id !== draggedCardId);

  if (!visible.length) {
    return full.length;
  }

  const clampedVisibleIndex = clamp(visibleDropIndex, visible.length);
  // Behind the last visible card there is no anchor to insert before, so anchor on it and add one.
  const isBehindLast = clampedVisibleIndex >= visible.length;
  const anchorId = isBehindLast ? visible[visible.length - 1] : visible[clampedVisibleIndex];
  const anchorIndex = full.indexOf(anchorId);

  if (anchorIndex < 0) {
    return clamp(visibleDropIndex, full.length);
  }
  return isBehindLast ? anchorIndex + 1 : anchorIndex;
}

export default resolveFullDropIndex;
