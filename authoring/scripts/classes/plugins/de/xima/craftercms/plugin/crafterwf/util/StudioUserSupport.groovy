package plugins.de.xima.craftercms.plugin.crafterwf.util

import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser

/**
 * Reads what the plugin needs to know about Studio users. The signed-in user comes without a fallback, because a
 * substitute ID would merge the data and notifications of several users.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class StudioUserSupport {

    private final def applicationContext

    StudioUserSupport(def applicationContext) {
        this.applicationContext = applicationContext
    }

    /**
     * Reads ID and username of the signed-in user in one Studio call that needs no {@code read_users} permission, and
     * fails when Studio cannot provide a user with a positive ID and a non-blank username.
     *
     * @return the signed-in user, never null.
     * @throws IllegalStateException when the {@code userService} bean is missing or Studio provides no complete user.
     */
    CurrentUser getCurrentUser() {
        def user = requireBean('userService').getCurrentUser()
        if (user == null) {
            throw new IllegalStateException('Studio returned no signed-in user')
        }
        def id = user.id as Long
        def username = user.username?.toString()?.trim()
        // Studio's user ID is a primitive long, so an unset ID arrives as 0 rather than null.
        if (id == null || id <= 0L || !username) {
            throw new IllegalStateException('Studio returned the signed-in user without ID or username')
        }
        return new CurrentUser(id, username)
    }

    /**
     * Looks up the ID of another user by username to resolve {@code @username} mentions. It needs Studio's global
     * {@code read_users} permission and therefore finds nobody when an author is signed in.
     *
     * @param username the username to look up, may be null or blank.
     * @return the user ID, or null when the username is blank, the user does not exist or the lookup fails.
     * @deprecated to be replaced once access to the data of other users is decided.
     */
    @Deprecated
    Long findUserIdByUsername(String username) {
        if (!username?.trim()) {
            return null
        }
        try {
            def userService = WorkflowBeanLookup.resolve(applicationContext, 'userService')
            if (userService != null) {
                def user = userService.getUserByIdOrUsername(-1L, username.trim())
                if (user?.id != null) {
                    return user.id as Long
                }
            }
        } catch (Exception ignored) {
        }
        return null
    }

    /**
     * Looks up a Studio bean that reading the signed-in user cannot do without.
     *
     * @param beanName the bean name.
     * @return the bean, never null.
     * @throws IllegalStateException when the bean is not available.
     */
    private def requireBean(String beanName) {
        def bean = WorkflowBeanLookup.resolve(applicationContext, beanName)
        if (bean == null) {
            throw new IllegalStateException("${beanName} bean is not available")
        }
        return bean
    }
}
