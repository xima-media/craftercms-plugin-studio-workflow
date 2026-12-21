package plugins.de.xima.craftercms.plugin.crafterwf.dao

/**
 * Builds ORDER BY terms the DAOs cannot express as a plain column, such as an order computed outside the database.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
final class SqlOrder {

    private SqlOrder() {
    }

    /**
     * Builds a MariaDB term that sorts a column by the position of its value in a given list, with one {@code ?} per
     * value for the caller to bind in list order. A value not in the list, NULL included, counts as position 0 and
     * comes first in ascending and last in descending order, as NULL does for a plain column.
     *
     * @param column the column name, taken as it is and therefore never from user input.
     * @param values the values in ascending order, may be empty.
     * @param direction {@code ASC} or {@code DESC}, taken as it is.
     * @return the term with its direction, the plain column when the list is empty.
     */
    static String byValueOrder(String column, List<String> values, String direction) {
        if (!values) {
            return "${column} ${direction}".toString()
        }
        return "FIELD(${column}, ${(['?'] * values.size()).join(', ')}) ${direction}".toString()
    }
}
