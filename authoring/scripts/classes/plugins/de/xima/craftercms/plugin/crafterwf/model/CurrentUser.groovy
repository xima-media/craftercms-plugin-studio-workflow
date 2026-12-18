package plugins.de.xima.craftercms.plugin.crafterwf.model

/**
 * The user signed in to Studio for the current request, as the plugin stores it on packages, comments and audit
 * entries.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class CurrentUser {

    final Long id
    final String username

    CurrentUser(Long id, String username) {
        this.id = id
        this.username = username
    }
}
