package plugins.de.xima.craftercms.plugin.crafterwf.model

/**
 * The user signed in to Studio for the current request, as the plugin stores it on packages, comments and audit
 * entries. An instance always holds a positive ID and a non-blank, trimmed username.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class CurrentUser {

    final Long id
    final String username

    /**
     * Creates the user after checking both values.
     *
     * @param id the Studio user ID, must be positive.
     * @param username the Studio username, must not be blank, stored trimmed.
     * @throws IllegalArgumentException when the ID is null or not positive or the username is blank.
     */
    CurrentUser(Long id, String username) {
        if (id == null || id <= 0L) {
            throw new IllegalArgumentException('CurrentUser needs a positive id')
        }
        def trimmedUsername = username?.trim()
        if (!trimmedUsername) {
            throw new IllegalArgumentException('CurrentUser needs a non-blank username')
        }
        this.id = id
        this.username = trimmedUsername
    }

    /**
     * Guards a service call that acts on behalf of a user, so it never runs without one.
     *
     * @param currentUser the user passed to the service.
     * @throws IllegalArgumentException when currentUser is null.
     */
    static void require(CurrentUser currentUser) {
        if (currentUser == null) {
            throw new IllegalArgumentException('currentUser is required')
        }
    }
}
