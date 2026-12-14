/**
 * Shared constants of the board components: widget ids and the length limits the forms enforce, matching the database
 * columns where one exists.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
export const projectToolsConfigurationWidgetId = 'org.rd.plugin.crafterwf.ProjectToolsConfiguration';

/** UI cap that keeps the step columns on the board readable. */
export const STEP_NAME_MAX_LENGTH = 80;

export const WORKFLOW_NAME_MAX_LENGTH = 255;

/** Matches wf_workflow_package.title VARCHAR(512) */
export const PACKAGE_TITLE_MAX_LENGTH = 512;

/** Reasonable UI cap for wf_workflow_package.description TEXT */
export const PACKAGE_DESCRIPTION_MAX_LENGTH = 10000;

export { STEP_COLOR_OPTIONS, STEP_COLOR_SWATCHES, BOARD_BACKGROUND_SWATCHES } from './colors';
