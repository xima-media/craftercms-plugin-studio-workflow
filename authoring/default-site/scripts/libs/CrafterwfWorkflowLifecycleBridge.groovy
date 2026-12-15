/*
 * Copyright (C) 2007-2022 Crafter Software Corporation. All Rights Reserved.
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License version 3 as published by
 * the Free Software Foundation.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <http://www.gnu.org/licenses/>.
 */

package scripts.libs

import org.slf4j.LoggerFactory

/**
 * Forwards content lifecycle events to the Crafter Workflow plugin of the site, if the site has it installed.
 * Lifecycle scripts only see the default-site classpath, so the plugin class is loaded through the site's script engine.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class CrafterwfWorkflowLifecycleBridge {

    private static final def logger = LoggerFactory.getLogger(CrafterwfWorkflowLifecycleBridge)

    private static final String PLUGIN_BRIDGE_CLASS = 'plugins.de.xima.craftercms.plugin.crafterwf.WorkflowContentLifecycleBridge'

    /**
     * Calls the plugin's lifecycle handler for the given event and silently skips sites without the plugin.
     *
     * @param applicationContext Studio's Spring context, the event is skipped when null
     * @param site the site id, the event is skipped when blank
     * @param path the content path, the event is skipped when blank
     * @param contentType the content type of the item
     * @param contentLifecycleOperation the operation name, e.g. NEW or UPDATE
     * @param user the user who triggered the event
     */
    static void handle(def applicationContext, String site, String path, String contentType,
                       def contentLifecycleOperation, def user) {
        if (!applicationContext || !site?.trim() || !path?.trim()) {
            logger.debug("Skip Crafter Workflow lifecycle bridge, missing application context, site or path")
            return
        }
        try {
            def engine = applicationContext.getBean('scriptEngineManager')?.getScriptEngine(site)
            if (!engine) {
                logger.debug("Skip Crafter Workflow lifecycle bridge, no script engine for site '{}'", site)
                return
            }
            def bridgeClass = engine.groovyClassLoader.loadClass(PLUGIN_BRIDGE_CLASS)
            logger.debug("Run Crafter Workflow lifecycle bridge on site '{}' path '{}' operation '{}'",
                    site, path, contentLifecycleOperation)
            bridgeClass.handle(applicationContext, site, path, contentType, contentLifecycleOperation, user)
        } catch (ClassNotFoundException ignored) {
            // Expected for every site without the Crafter Workflow plugin
            logger.debug("Skip Crafter Workflow lifecycle bridge, plugin not installed in site '{}'", site)
        } catch (Exception e) {
            logger.warn("Crafter Workflow lifecycle bridge failed on site '{}' path '{}'", site, path, e)
        }
    }
}
