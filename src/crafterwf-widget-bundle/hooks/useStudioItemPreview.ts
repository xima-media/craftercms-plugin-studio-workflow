import { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { useIntl } from 'react-intl';

import useActiveSiteId from '@craftercms/studio-ui/hooks/useActiveSiteId';
import { useEnv } from '@craftercms/studio-ui/hooks/useEnv';
import { fetchSandboxItem } from '@craftercms/studio-ui/services/content';

import { isValidContentPath } from '../utils/attachmentUtils';
import { openContentInInspectMode, previewStudioItem, StudioPreviewItem } from '../utils/studioItemPreview';

/**
 * Binds the preview helpers of `studioItemPreview` to the active site, so a component can open an item or a path in the
 * preview dialog or in the preview with edit mode off.
 *
 * @return the callbacks `previewItem`, `previewPath`, `inspectItem` and `inspectPath`, which do nothing without a site or path.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
export function useStudioItemPreview() {
  const dispatch = useDispatch();
  const site = useActiveSiteId();
  const { authoringBase, guestBase } = useEnv();
  const { formatMessage } = useIntl();

  const previewItem = useCallback(
    (item: StudioPreviewItem) => {
      if (!item?.path || !site) {
        return;
      }
      previewStudioItem(item, { dispatch, site, authoringBase, guestBase, formatMessage });
    },
    [authoringBase, dispatch, formatMessage, guestBase, site]
  );

  const previewPath = useCallback(
    (path: string, label?: string) => {
      if (!isValidContentPath(path) || !site) {
        return;
      }
      fetchSandboxItem(site, path, { castAsDetailedItem: true }).subscribe({
        next(sandboxItem) {
          previewStudioItem(sandboxItem as StudioPreviewItem, {
            dispatch,
            site,
            authoringBase,
            guestBase,
            formatMessage
          });
        },
        error() {
          previewStudioItem(
            { path, label: label || path },
            {
              dispatch,
              site,
              authoringBase,
              guestBase,
              formatMessage
            }
          );
        }
      });
    },
    [authoringBase, dispatch, formatMessage, guestBase, site]
  );

  const inspectPath = useCallback(
    (path: string, label?: string) => {
      if (!isValidContentPath(path) || !site) {
        return;
      }
      fetchSandboxItem(site, path, { castAsDetailedItem: true }).subscribe({
        next(sandboxItem) {
          openContentInInspectMode(sandboxItem as StudioPreviewItem, {
            dispatch,
            site,
            authoringBase,
            guestBase,
            formatMessage
          });
        },
        error() {
          openContentInInspectMode(
            { path, label: label || path },
            {
              dispatch,
              site,
              authoringBase,
              guestBase,
              formatMessage
            }
          );
        }
      });
    },
    [authoringBase, dispatch, formatMessage, guestBase, site]
  );

  const inspectItem = useCallback(
    (item: StudioPreviewItem) => {
      if (!item?.path || !site) {
        return;
      }
      openContentInInspectMode(item, { dispatch, site, authoringBase, guestBase, formatMessage });
    },
    [authoringBase, dispatch, formatMessage, guestBase, site]
  );

  return { previewItem, previewPath, inspectPath, inspectItem };
}

export default useStudioItemPreview;
