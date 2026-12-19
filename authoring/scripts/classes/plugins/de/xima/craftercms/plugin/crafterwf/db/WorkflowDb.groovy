package plugins.de.xima.craftercms.plugin.crafterwf.db

import groovy.sql.Sql

import javax.sql.DataSource

/**
 * JDBC access via Studio's connection pool. All plugin SQL uses fully qualified table names.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
class WorkflowDb {

    private static final String SCHEMA_NAME = 'crafter-workflow'

    final String schemaName
    /** JDBC pool, its name avoids Groovy getter recursion on {@code getDataSource()}. */
    final DataSource jdbcDataSource
    private final SchemaMigrator migrator

    /**
     * Binds the plugin database to Studio's connection pool without opening a connection.
     *
     * @param dataSource Studio's {@code dataSource} bean, never null.
     */
    WorkflowDb(DataSource dataSource) {
        this.schemaName = SCHEMA_NAME
        this.jdbcDataSource = dataSource
        this.migrator = new SchemaMigrator(this)
    }

    /**
     * Fully qualified table name as a plain String (not a GString).
     * Never embed via {@code "${db.table(...)}"} in SQL passed to groovy.sql.Sql — interpolated
     * GStrings become JDBC {@code ?} placeholders, which is invalid for identifiers.
     */
    String table(String tableName) {
        return '`' + schemaName + '`.' + tableName
    }

    String qualifiedSchema() {
        return '`' + schemaName + '`'
    }

    void migrate() {
        migrator.migrateIfNeeded()
    }

    void requireReady() {
        migrator.requireReady()
    }

    Map getSchemaStatus() {
        return migrator.getStatus()
    }

    def <T> T withSql(Closure<T> work) {
        def sql = new Sql(jdbcDataSource)
        try {
            return work(sql)
        } finally {
            sql.close()
        }
    }

    def <T> T inTransaction(Closure<T> work) {
        def conn = null
        Sql sql = null
        try {
            conn = jdbcDataSource.getConnection()
            conn.autoCommit = false
            sql = new Sql(conn)
            def result = work(sql)
            conn.commit()
            return result
        } catch (Exception e) {
            if (conn != null) {
                try {
                    conn.rollback()
                } catch (Exception ignored) {
                }
            }
            throw e
        } finally {
            if (sql != null) {
                try {
                    sql.close()
                } catch (Exception ignored) {
                }
            } else if (conn != null) {
                try {
                    conn.close()
                } catch (Exception ignored) {
                }
            }
        }
    }

    static String uuid() {
        return UUID.randomUUID().toString()
    }

    static Date now() {
        return new Date()
    }
}
