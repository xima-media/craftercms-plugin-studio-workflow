# Notifications

How workflow events reach users via **in-app** inbox and optional **email** in the Studio Tools panel.

## Channels

| Channel | Status |
|---------|--------|
| **In-app** | ✅ Persistent inbox, bell badge, clickable navigation to package/content |
| **Email** | ✅ Immediate delivery via Studio `mailSender` (direct send); custom HTML templates |

Every notifiable event creates an **in-app** row in `wf_notification`.

## Model: `wf_notification`

| Column | Notes |
|--------|-------|
| `id` | UUID |
| `site_id` | Crafter site |
| `user_id` | Recipient Studio user ID |
| `title` | Short headline |
| `message` | Body text |
| `target_type` | `workflow_package` or `content` |
| `target_id` | Target entity ID or content path |
| `read_b` | `0` = unread |
| `resolved_b` | User-resolved flag |
| `archived_b` | Hidden from default lists when set |
| `created_on`, `modified_on` | Timestamps |

List API enriches notifications with navigation context where possible: `targetTitle`, `targetWorkflowId`.

### User preference: `wf_user_notification_preference`

| Column | Notes |
|--------|-------|
| `delivery_mode` | `immediate` \| `daily_summary` (`daily_summary` stored but digest job not yet implemented) |
| `summary_time` | Optional digest time (for future daily summary) |
| `email_enabled` | Master email toggle — when true and mode is `immediate`, sends on each notification |

**API:** `notification/preferences/get.json`, `notification/preferences/save.json` (POST with JSON body; a `deliveryMode` other than `immediate` or `daily_summary` is rejected with 400 `INVALID_PARAMETER`).

## Implemented event triggers

| Event | Recipients | Source |
|-------|------------|--------|
| Comment `@mention` | Mentioned users | `CommentService.notifyMentionedUsers` |

Comment mentions are the only source of notifications. No endpoint creates a notification directly, neither for the signed-in user nor for anyone else.

Package move and generic comment-added notifications are **not** yet implemented.

## UI widgets

![Notifications panel with email preferences and mention alerts](./images/notifications-panel.png)

| Widget ID | Purpose |
|-----------|---------|
| `de.xima.craftercms.plugin.crafterwf.notificationsToolbarButton` | Bell with unread count; polls every 30s, stops polling on `SCHEMA_NOT_READY` until Studio is reloaded |
| `de.xima.craftercms.plugin.crafterwf.notificationsPanel` | Inbox with labeled links (Content / Workflow Package) |

Listing notifications never changes them. Once the panel has shown its list, it marks the unread notifications it shows as read through `notification/mark-read.json` and then lets the bell refresh its count; a notification arriving after the panel loaded stays unread. Errors appear as the translated message of their code, for `SCHEMA_NOT_READY` the hint to install or update the schema.

Click-through uses `notificationNavigation.ts` to open preview or the board with the package expanded.

## API (implemented)

See [API_CONTRACT.md](./API_CONTRACT.md):

- `notification/list.json`
- `notification/unread-count.json`
- `notification/mark-read.json`
- `notification/resolve.json`
- `notification/archive.json`
- `notification/preferences/get.json`
- `notification/preferences/save.json`

## Email delivery

Workflow notification emails use Studio **SMTP config** (`studio.mail.*`) but send **directly** via `mailSender` + `EmailFactoryImpl` — they do **not** use Studio's `EmailMessageSender` background queue (OOTB publish/review mail does).

1. `NotificationService.createNotification` inserts the in-app row.
2. `NotificationEmailService` reads `wf_user_notification_preference` for the recipient.
3. When `email_enabled` and `delivery_mode=immediate`, it sends via direct SMTP.
4. Server logs are prefixed with `[crafterwf]` — evaluate, send, skip, and failure lines all use this prefix.

Emails are **custom HTML** (plugin-branded) with title, message, target context, and an **Open in Crafter Studio** link:

```
{authoringUrl}/studio/preview#/?page={encodedPage}&site={siteId}
```

Default `page` is `/` (`%2F`). Content notifications map `/site/website/...` paths to the preview page param (same rules as the app preview handler).

Recipients must have a valid email on their Studio user profile (Users → profile **email** field). Missing email or SMTP misconfiguration is skipped with a `[crafterwf]` warning; in-app notification is still created.

Configure SMTP in Studio global config, e.g. `studio.mail.host`, `studio.mail.port`, `studio.mail.from.default`.

**Not workflow plugin mail:** `org.craftercms.studio.impl.v1.job.EmailMessageSender` errors (e.g. `Error sending email to ''`) without `[crafterwf]` in the same window come from OOTB publish notifications, often after workflow step actions call `workflowService.publish`.

## Planned email flow

```mermaid
flowchart TD
    A[NotificationService.create event] --> B[INSERT wf_notification in-app]
    B --> C[Read wf_user_notification_preference]
    C --> D{email_enabled?}
    D -->|no| E[Done]
    D -->|yes| F{delivery_mode}
    F -->|immediate| G[Send via mailSender + EmailFactoryImpl]
    F -->|daily_summary| H[Queue for digest job — not yet implemented]
```

## Related documents

- [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md)
- [API_CONTRACT.md](./API_CONTRACT.md)
- [EXTENSIONS.md](./EXTENSIONS.md)
