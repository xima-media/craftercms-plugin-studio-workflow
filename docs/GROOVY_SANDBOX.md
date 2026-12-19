# Groovy sandbox compatibility

Crafter Studio plugin REST scripts and classes under `config/studio/scripts/classes/` run with the **Groovy sandbox** enabled by default (`studio.scripting.sandbox.enable: true`).

## Rules used by this plugin

1. **Bean lookup** — Only `StudioBeans` looks up Studio beans, each by its name in Studio 4.7.2, and every other class gets them through its constructor. For REST scripts it uses `applicationContext.get('beanName')`, which maps to `ApplicationContextAccessor.get(String)`. That call is not on Studio's own whitelist, so with the whitelist enabled it needs a site whitelist entry like every other call (see below). For the content lifecycle bridge, which passes Studio's raw `ApplicationContext`, it uses `getBean('beanName')`, allowed by the lifecycle whitelist fragment. A bean Studio does not provide fails the request: the caller gets 500 `INTERNAL_ERROR` without detail, and the server log names the missing bean. Do **not** use `containsBean`, `WebApplicationContextUtils`, or `RequestContextHolder` in plugin code.

2. **JDBC** — Use Studio’s pooled `dataSource` bean and `groovy.sql.Sql` with **fully qualified** table names (`` `crafter-workflow`.wf_* ``).

3. **Logging** — Use `org.slf4j.LoggerFactory.getLogger` (whitelisted).

4. **SQL identifiers** — Never embed schema/table names with GString interpolation in strings passed to `groovy.sql.Sql` (e.g. `"FROM ${db.table('x')}"`). Groovy Sql converts GString values into JDBC `?` placeholders, which is valid for **values** but not **identifiers** (schema/table names). Use plain string concatenation: `'FROM ' + db.table('wf_workflow_package') + ' WHERE id = ?'`.

## Studio configuration

| Setting | Default | Plugin impact |
|--------|---------|----------------|
| `studio.scripting.sandbox.enable` | `true` | Sandbox + `SandboxTransformer` on scripts/classes |
| `studio.scripting.sandbox.whitelist.enable` | `false` | When `false`, only the **blacklist** applies; `groovy.sql` works without extra entries |
| `studio.scripting.restrictBeans` | `false` | When `true`, only beans matching `studio.scripting.allowedBeans` are returned by `applicationContext.get()` |

If **bean restriction** is enabled, add at least:

```yaml
studio.scripting.allowedBeans: dataSource,contentService,cstudioContentService,configurationService,cstudioSecurityService,userService,publishService,studio.workflowService,studioConfiguration,mailSender,mailSenderNoAuth,cstudioServicesConfig
```

If **whitelist** is enabled (`studio.scripting.sandbox.whitelist.enable: true`), the plugin ships only the fragment for the content lifecycle hook (`authoring/default-site/groovy/crafterwf-lifecycle-whitelist.append`, appended to Studio's whitelist at installation). Every other call the plugin classes make outside the Studio whitelist has to be added to the site whitelist (often `config/studio/extension/groovy/whitelist`) and maintained there. Commit the site sandbox change in Studio so the whitelist reloads.
