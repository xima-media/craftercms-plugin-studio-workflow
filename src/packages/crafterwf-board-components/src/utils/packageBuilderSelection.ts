/**
 * Selection arithmetic and the local date of the "My unpublished work" dashlet.
 *
 * Kept apart from the component because the dashlet spans pages: a selection survives paging, so adding and
 * removing whole pages is list arithmetic rather than a checkbox state.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.12
 */

/**
 * Formats a date as an ISO day in the viewer's own time zone.
 *
 * The backend puts this into the title prefix, so the day has to be the editor's own, which is why the value is
 * built from the local getters rather than from {@link Date#toISOString}.
 *
 * @param date the date to format.
 * @return the day as `YYYY-MM-DD`.
 */
export function toLocalDateIso(date: Date): string {
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

/**
 * Adds or removes one path.
 *
 * @param selectedPaths the current selection, left untouched.
 * @param path the path to toggle.
 * @param checked true to add it, false to remove it.
 * @return the new selection, without duplicates.
 */
export function toggleSelectedPath(selectedPaths: string[], path: string, checked: boolean): string[] {
  if (!checked) {
    return selectedPaths.filter((selected) => selected !== path);
  }
  return selectedPaths.includes(path) ? selectedPaths : [...selectedPaths, path];
}

/**
 * Adds or removes every path of the current page, leaving the selection of other pages untouched.
 *
 * @param selectedPaths the current selection, left untouched.
 * @param pagePaths the paths of the page being toggled.
 * @param checked true to add them, false to remove them.
 * @return the new selection.
 */
export function toggleSelectedPaths(selectedPaths: string[], pagePaths: string[], checked: boolean): string[] {
  if (!checked) {
    return selectedPaths.filter((selected) => !pagePaths.includes(selected));
  }
  return [...selectedPaths, ...pagePaths.filter((path) => !selectedPaths.includes(path))];
}

/**
 * Counts how many paths of the current page are selected, which drives the header checkbox.
 *
 * @param selectedPaths the current selection, spanning every page.
 * @param pagePaths the paths of the page on screen.
 * @return the number of selected paths on that page.
 */
export function countSelectedOnPage(selectedPaths: string[], pagePaths: string[]): number {
  return pagePaths.filter((path) => selectedPaths.includes(path)).length;
}

/**
 * Builds the snackbar text for a finished package creation.
 *
 * Skipped paths stay selected in the dashlet, so the message says how many there are rather than listing them:
 * the packaged content drops out of the list, what is left and still ticked is exactly what was skipped.
 *
 * @param created number of packages created; callers handle zero as a failure and never reach here with it.
 * @param skippedCount number of selected paths that matched no workflow.
 */
export function buildCreateResultMessage(created: number, skippedCount: number): string {
  const packages = created === 1 ? 'Package created.' : `${created} packages created.`;
  if (skippedCount === 0) {
    return packages;
  }
  const items = skippedCount === 1 ? '1 item matched no workflow and stays selected.'
    : `${skippedCount} items matched no workflow and stay selected.`;
  return `${packages} ${items}`;
}
