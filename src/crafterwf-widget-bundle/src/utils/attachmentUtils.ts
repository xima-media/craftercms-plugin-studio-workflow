/**
 * Path and label helpers for package attachments, telling content paths from static assets and resolving what an
 * attachment shows and points to.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */

import { defineMessages, IntlShape } from 'react-intl';

const messages = defineMessages({
  attachment: {
    id: 'de.xima.craftercms.plugin.crafterwf.attachmentUtils.attachment',
    defaultMessage: 'Attachment'
  }
});

export function resolveAttachmentLabel(item: Record<string, unknown> | string): string {
  if (typeof item === 'string') {
    return resolveAttachmentLabel({ path: item });
  }
  const candidates = [item.label, item.internalName, item.name, item['internal-name']];
  for (const candidate of candidates) {
    if (typeof candidate === 'string') {
      const trimmed = candidate.trim();
      if (trimmed && trimmed !== 'undefined' && trimmed !== 'null') {
        return trimmed;
      }
    }
  }

  const path = item.path ?? item.uri ?? item.url;
  if (typeof path === 'string' && path.trim()) {
    const segments = path.split('/').filter(Boolean);
    return segments[segments.length - 1] || path;
  }

  return 'Attachment';
}

export function isStaticAssetPath(path: string | undefined | null): boolean {
  return !!path?.startsWith('/static-assets/');
}

export function isValidContentPath(path: string | undefined | null): boolean {
  if (!path || !path.trim()) {
    return false;
  }
  const trimmed = path.trim();
  return trimmed !== 'undefined' && trimmed !== 'null';
}

/** True for repository paths the workflow bypass API accepts (not numeric ids or URLs). */
export function isSandboxContentPath(path: string | undefined | null): boolean {
  if (!isValidContentPath(path)) {
    return false;
  }
  const trimmed = path!.trim();
  return trimmed.startsWith('/site/') || trimmed.startsWith('/static-assets/');
}

/** Drop null/empty/invalid paths before calling Studio sandbox_items_by_path. */
export function filterValidSandboxPaths(paths: Array<string | null | undefined>): string[] {
  const seen = new Set<string>();
  const valid: string[] = [];
  paths.forEach((path) => {
    if (!isValidContentPath(path)) {
      return;
    }
    const trimmed = path!.trim();
    if (seen.has(trimmed)) {
      return;
    }
    seen.add(trimmed);
    valid.push(trimmed);
  });
  return valid;
}

/** Resolve a sandbox item path from Studio save/preview payloads (uri, path, localId). */
export function resolveSandboxItemPath(item: Record<string, unknown> | null | undefined): string | null {
  if (!item) {
    return null;
  }
  const candidates = [item.path, item.uri, item.localId, item.url];
  for (const candidate of candidates) {
    if (typeof candidate === 'string' && isSandboxContentPath(candidate)) {
      return candidate.trim();
    }
  }
  return null;
}

/**
 * Reads the content path from an attachment URL, either a static asset path or a preview URL with `contentId`.
 *
 * @param url the attachment URL, encoded or not
 * @return the content path, `null` when the URL carries none.
 */
export function extractContentPathFromAttachmentUrl(url: string): string | null {
  if (!url) {
    return null;
  }
  if (url.startsWith('/static-assets/')) {
    return url;
  }

  let working = url;
  try {
    if (url.includes('%')) {
      working = decodeURIComponent(url);
    }
  } catch {
    working = url;
  }

  const contentIdMarker = 'contentId=';
  const markerIndex = working.indexOf(contentIdMarker);
  if (markerIndex < 0) {
    const encodedMarker = 'contentId%3D';
    const encodedIndex = url.indexOf(encodedMarker);
    if (encodedIndex < 0) {
      return null;
    }
    let path = url.substring(encodedIndex + encodedMarker.length);
    const amp = path.indexOf('%26');
    if (amp >= 0) {
      path = path.substring(0, amp);
    }
    try {
      path = decodeURIComponent(path);
    } catch {
      // keep raw path
    }
    return path && path !== 'undefined' ? path : null;
  }

  let path = working.substring(markerIndex + contentIdMarker.length);
  const amp = path.indexOf('&');
  if (amp >= 0) {
    path = path.substring(0, amp);
  }
  try {
    path = decodeURIComponent(path);
  } catch {
    // keep raw path
  }
  return path && path !== 'undefined' ? path : null;
}

/** Returns the URL/path to use for display, preview, and linking. */
export function resolveAttachmentUrl(attachment: { url?: string }): string {
  const extracted = extractContentPathFromAttachmentUrl(attachment.url || '');
  if (extracted && isStaticAssetPath(extracted)) {
    return extracted;
  }
  if (extracted && isValidContentPath(extracted)) {
    return extracted;
  }
  return attachment.url || '#';
}

/**
 * Resolves the name an attachment is shown under: its stored name, else the last path segment, else its URL.
 *
 * @param attachment the attachment as the package details return it
 * @param formatMessage formats the generic fallback name used when the attachment has neither name nor URL
 * @return a non-empty display name
 */
export function resolveAttachmentDisplayName(
  attachment: { name?: string; url?: string },
  formatMessage: IntlShape['formatMessage']
): string {
  const name = attachment.name?.trim();
  if (name && name !== 'undefined' && name !== 'null') {
    return name;
  }

  const path = extractContentPathFromAttachmentUrl(attachment.url || '');
  if (path) {
    const segments = path.split('/').filter(Boolean);
    return segments[segments.length - 1] || path;
  }

  return attachment.url || formatMessage(messages.attachment);
}
