import * as React from 'react';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import type { Dispatch } from 'redux';
import { Box, Container, Stack, Typography } from '@mui/material';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { showEditDialog, showPreviewDialog } from '@craftercms/studio-ui/state/actions/dialogs';
import { useSelection } from '@craftercms/studio-ui/hooks/useSelection';
import { isImage } from '@craftercms/studio-ui/utils/content';
import { fetchSandboxItem } from '@craftercms/studio-ui/services/content';
import type { DetailedItem } from '@craftercms/studio-ui/models/Item';

interface PreviewContext {
  siteId: string;
  contentId: string;
  authoringBase: string;
  setStatusMessage: (message: string) => void;
  dispatch: Dispatch;
}

/**
 * Opens a content item the way Studio shows its type: pages in the preview, components and level descriptors in the
 * read-only edit dialog, assets in the preview dialog.
 *
 * @param sandboxItem the item to open
 * @param context the project, the item path, Studio's authoring base, the dispatch and a setter for the status text
 *   shown when the type cannot be previewed, see {@link PreviewContext}
 */
function handlePreviewRequest(
  sandboxItem: DetailedItem,
  { siteId, contentId, authoringBase, setStatusMessage, dispatch }: PreviewContext
) {
  if (sandboxItem.systemType === 'page') {
    const pageUrl = contentId.replace('/site/website/', '').replace('index.xml', '').replace('.xml', '.html');
    window.location.href = '/studio/preview#/?page=' + pageUrl + '&site=' + siteId;
  } else if (sandboxItem.systemType === 'component' || sandboxItem.systemType === 'levelDescriptor') {
    dispatch(
      showEditDialog({
        site: siteId,
        path: contentId,
        authoringBase: authoringBase,
        readonly: true
      })
    );
  } else if (sandboxItem.systemType === 'asset') {
    if (isImage(contentId)) {
      dispatch(
        showPreviewDialog({
          site: siteId,
          type: 'image',
          url: contentId,
          authoringBase: authoringBase
        })
      );
    } else if (contentId.endsWith('.mp4')) {
      dispatch(
        showPreviewDialog({
          site: siteId,
          type: 'video',
          url: contentId,
          authoringBase: authoringBase
        })
      );
    } else {
      dispatch(
        showPreviewDialog({
          site: siteId,
          type: 'editor',
          url: contentId,
          authoringBase: authoringBase
        })
      );
    }
  } else {
    setStatusMessage("Oops, we don't know how to preview this type of content item.");
  }
}

/**
 * Status page of the deep links, the plugin's name with a single line of text.
 *
 * @param props `message`, the text to show
 * @returns the centered status page.
 */
function CrafterWfAppPage(props: { message: string }) {
  return (
    <Container maxWidth="sm" sx={{ py: 6, px: 2 }}>
      <Stack spacing={2} alignItems="center" textAlign="center">
        <Box
          component="img"
          src="/studio/static-assets/images/content_creation.svg"
          alt=""
          sx={{ width: 'min(240px, 80%)', opacity: 0.95 }}
        />
        <Typography variant="h5" component="h1" fontWeight={600}>
          Crafter Workflow
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {props.message}
        </Typography>
      </Stack>
    </Container>
  );
}

/**
 * Opens the content item named in the link's query (`contentId`, `siteId`): pages in Studio's preview, components
 * and level descriptors in the edit dialog, everything else in the preview dialog.
 *
 * @returns the status page, showing the progress or why the item cannot be opened.
 */
function Preview() {
  const { search } = useLocation();

  const searchArgs = new URLSearchParams(search);
  const contentId = searchArgs.get('contentId');
  const siteId = searchArgs.get('siteId');
  const dispatch = useDispatch();
  const authoringBase = useSelection((state) => state.env.authoringBase);
  const [statusMessage, setStatusMessage] = useState('We are processing your request :)');

  useEffect(() => {
    if (!siteId || !contentId) {
      setStatusMessage('siteId and contentId are required parameters for preview.');
      return;
    }

    const params = { siteId, contentId, authoringBase, setStatusMessage, dispatch };

    fetchSandboxItem(siteId, contentId, { castAsDetailedItem: true }).subscribe({
      next(sandboxItem) {
        handlePreviewRequest(sandboxItem, params);
      },
      error() {
        setStatusMessage("Oops! We can't find the content you are looking for.");
      }
    });
  }, [siteId, contentId, authoringBase, dispatch]);

  return <CrafterWfAppPage message={statusMessage} />;
}

function Index() {
  return (
    <CrafterWfAppPage message="We don't recognize that URL. Open the board from the Tools panel or use a valid preview link." />
  );
}

/**
 * Landing page of the workflow's deep links, routing `#/preview` to the content preview and the bare hash to a hint.
 *
 * @returns the hash router with both routes.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/preview/:arg1?" element={<Preview />} />
        <Route path="/" element={<Index />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
