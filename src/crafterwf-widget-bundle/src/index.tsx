/**
 * Entry of the widget bundle: registers every widget Studio can mount from this plugin and starts the global Studio
 * hooks once the bundle loads. Which of these widgets Studio actually shows is decided by the plugin descriptor.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
import { PluginDescriptor } from '@craftercms/studio-ui';
// The build collects it into react-flow.css, which Studio loads through `stylesheets` below.
import '@xyflow/react/dist/style.css';
import Board from './components/Board';
import OpenBoardDialogPanelButton from './components/OpenBoardDialogPanelButton';
import ContentCommentsPanel from './components/contentComments/ContentCommentsPanel';
import ContentCommentsToolbarButton from './components/contentComments/ContentCommentsToolbarButton';
import NotificationsPanel from './components/notifications/NotificationsPanel';
import NotificationsToolbarButton from './components/notifications/NotificationsToolbarButton';
import ActiveWorkflowsToolbarButton from './components/activeWorkflows/ActiveWorkflowsToolbarButton';
import RecycleBinDialog from './components/recycleBin/RecycleBinDialog';
import RecycleBinToolbarButton from './components/recycleBin/RecycleBinToolbarButton';
import WorkflowBypassGuard from './components/workflowBypass/WorkflowBypassGuard';
import WorkflowBypassGuardHost from './components/workflowBypass/WorkflowBypassGuardHost';
import { mountWorkflowStudioHooks } from './utils/mountWorkflowStudioHooks';
import ProjectToolsConfiguration from './components/projectTools/ProjectToolsConfiguration';
import { projectToolsConfigurationWidgetId } from './consts';
import { locales } from './i18n/locales';

const plugin: PluginDescriptor = {
  locales,
  scripts: undefined,
  stylesheets: ['react-flow.css'],
  id: 'de.xima.craftercms.plugin.crafterwf',
  widgets: {
    'de.xima.craftercms.plugin.crafterwf.openBoardButton': OpenBoardDialogPanelButton,
    'de.xima.craftercms.plugin.crafterwf.board': Board,
    'de.xima.craftercms.plugin.crafterwf.contentCommentsToolbarButton': ContentCommentsToolbarButton,
    'de.xima.craftercms.plugin.crafterwf.contentCommentsPanel': ContentCommentsPanel,
    'de.xima.craftercms.plugin.crafterwf.notificationsToolbarButton': NotificationsToolbarButton,
    'de.xima.craftercms.plugin.crafterwf.notificationsPanel': NotificationsPanel,
    'de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton': ActiveWorkflowsToolbarButton,
    'de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton': RecycleBinToolbarButton,
    'de.xima.craftercms.plugin.crafterwf.recycleBinDialog': RecycleBinDialog,
    'de.xima.craftercms.plugin.crafterwf.workflowBypassGuard': WorkflowBypassGuardHost,
    [projectToolsConfigurationWidgetId]: ProjectToolsConfiguration
  }
};

export {
  OpenBoardDialogPanelButton,
  Board,
  ContentCommentsPanel,
  ContentCommentsToolbarButton,
  NotificationsPanel,
  NotificationsToolbarButton,
  ActiveWorkflowsToolbarButton,
  RecycleBinDialog,
  RecycleBinToolbarButton,
  WorkflowBypassGuard,
  ProjectToolsConfiguration,
  projectToolsConfigurationWidgetId
};

export default plugin;

mountWorkflowStudioHooks();
