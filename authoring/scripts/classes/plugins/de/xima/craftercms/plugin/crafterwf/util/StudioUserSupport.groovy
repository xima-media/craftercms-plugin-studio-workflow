package plugins.de.xima.craftercms.plugin.crafterwf.util

import org.craftercms.studio.api.v1.service.security.SecurityService
import org.craftercms.studio.api.v2.service.security.UserService
import plugins.de.xima.craftercms.plugin.crafterwf.model.CurrentUser

/**
 * Reads what the plugin needs to know about Studio users. The signed-in user comes without a fallback, because a
 * substitute ID would merge the data and notifications of several users.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class StudioUserSupport {

    private final UserService userService
    private final SecurityService securityService

    StudioUserSupport(UserService userService, SecurityService securityService) {
        this.userService = userService
        this.securityService = securityService
    }

    /**
     * Resolves stored usernames to the persons a response shows, through Studio's v1 user profile, which needs no
     * {@code read_users} permission. Each distinct non-blank name costs one Studio call, nothing is cached beyond the
     * call, and the email Studio returns along is dropped.
     *
     * @param usernames the usernames of one response, may be null and contain null, blank or repeated names.
     * @return per trimmed username a map with {@code username}, {@code firstName} and {@code lastName}, the names null
     *     when Studio does not know the user or the lookup fails.
     */
    Map<String, Map> resolvePersons(Collection<String> usernames) {
        Map<String, Map> persons = [:]
        usernames?.each { raw ->
            def username = raw?.toString()?.trim()
            if (username && !persons.containsKey(username)) {
                persons[username] = lookUpPerson(username)
            }
        }
        return persons
    }

    /**
     * Picks the person of a stored username from the result of {@link #resolvePersons}.
     *
     * @param persons the resolved persons of the response, may be null.
     * @param username the stored username, may be null or blank.
     * @return the person, null when no username is stored.
     */
    static Map personOf(Map<String, Map> persons, def username) {
        def key = username?.toString()?.trim()
        return key ? (persons?.get(key) ?: [username: key, firstName: null, lastName: null]) : null
    }

    /**
     * Orders stored usernames by the name the interface shows for them, so a list sorted by user follows that name
     * across all its pages. The name is first and last name, or the username when Studio has none, compared ignoring
     * case, with the username deciding between equal names.
     *
     * @param usernames the distinct stored values of a user column, may be null and contain null or blank values.
     * @param persons the values resolved through {@link #resolvePersons}, which the caller reuses for its response.
     * @return the non-blank values unchanged in ascending order of their shown name.
     */
    static List<String> sortByDisplayName(Collection<String> usernames, Map<String, Map> persons) {
        def values = (usernames ?: []).findAll { it?.toString()?.trim() }.collect { it.toString() }.unique()
        def displayNames = values.collectEntries { value -> [(value): displayName(personOf(persons, value))] }
        return values.sort(false) { String a, String b ->
            String.CASE_INSENSITIVE_ORDER.compare(displayNames[a], displayNames[b]) ?: a.trim() <=> b.trim()
        }
    }

    /**
     * Names a person the way the interface does.
     *
     * @param person a person from {@link #resolvePersons}.
     * @return first and last name joined by a space, the username when both are missing.
     */
    private static String displayName(Map person) {
        def name = [person.firstName, person.lastName].findAll().join(' ')
        return name ?: person.username
    }

    /**
     * Reads first and last name of one user from Studio's profile.
     *
     * @param username the trimmed username.
     * @return the person, with null names when Studio answers with an empty profile or fails.
     */
    private Map lookUpPerson(String username) {
        Map profile = null
        try {
            profile = securityService.getUserProfile(username)
        } catch (Exception ignored) {
            // A deleted user must not fail the response, the stored username is shown instead.
        }
        return [
            username : username,
            firstName: blankToNull(profile?.first_name),
            lastName : blankToNull(profile?.last_name)
        ]
    }

    /**
     * Normalizes a name from Studio's profile.
     *
     * @param value the profile value, may be null.
     * @return the trimmed text, null when it is null or blank.
     */
    private static String blankToNull(def value) {
        def text = value?.toString()?.trim()
        return text ?: null
    }

    /**
     * Reads ID and username of the signed-in user in one Studio call that needs no {@code read_users} permission, and
     * fails when Studio cannot provide a user with a positive ID and a non-blank username.
     *
     * @return the signed-in user, never null.
     * @throws IllegalStateException when Studio provides no complete user.
     */
    CurrentUser getCurrentUser() {
        def user = userService.getCurrentUser()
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
            def user = userService.getUserByIdOrUsername(-1L, username.trim())
            if (user?.id != null) {
                return user.id as Long
            }
        } catch (Exception ignored) {
        }
        return null
    }
}
