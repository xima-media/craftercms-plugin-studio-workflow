import * as React from 'react';
import { useState } from 'react';

import { Box, Chip, Stack } from '@mui/material';

import { defineMessages, useIntl } from 'react-intl';

import EnhancedDialog from '@craftercms/studio-ui/components/EnhancedDialog';
import DialogBody from '@craftercms/studio-ui/components/DialogBody';
import ConfirmDialog from '@craftercms/studio-ui/components/ConfirmDialog';
import type { DialogHeaderProps } from '@craftercms/studio-ui/components/DialogHeader';

import CardRecord from '../types/CardRecord';
import CardDetails from './CardDetails';
import BoardCardActions from './CardActions';
import { PackageDetails } from '../hooks/usePackageDetails';
import { resolveStepColor } from '../colors';

/** Hidden for version 1.0.0, the due date keeps working in the API and stays stored. */
const SHOW_PACKAGE_DUE_DATE = false;

/** Hidden for version 1.0.0, CardActions stays intact so the package menu can be shown again later. */
export const SHOW_PACKAGE_ACTIONS = false;

/** Shows the package's step as a chip in the header, a trial that may be dropped after the visual review. */
const SHOW_STEP_CHIP = true;

const messages = defineMessages({
  discardChanges: {
    id: 'de.xima.craftercms.plugin.crafterwf.packageDetailsDialog.discardChanges',
    defaultMessage: 'Close without saving changes?'
  }
});

// The header holds a chip, which is not allowed inside the header's default h2.
const titleTypographyProps = { component: 'div' } as unknown as DialogHeaderProps['titleTypographyProps'];

export interface PackageDetailsDialogProps {
  card: CardRecord;
  /** The step the package lies in, as its board column shows it. */
  step: { name: string; color?: string };
  open: boolean;
  onClose: () => void;
  /** State and actions of the package, held by the board card so its package menu shares them. */
  packageDetails: PackageDetails;
}

/**
 * Details dialog of a package in Studio's dialog frame, with the package's step as a chip in the header and
 * {@link CardDetails} as its body. It closes through the header's close button, Escape and the backdrop, after asking
 * first while title or description is being edited with a changed value.
 *
 * @param props see {@link PackageDetailsDialogProps}.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const PackageDetailsDialog = ({ card, step, open, onClose, packageDetails }: PackageDetailsDialogProps) => {
  const { formatMessage } = useIntl();
  const stepColor = resolveStepColor(step.color);
  const [titleDirty, setTitleDirty] = useState(false);
  const [descriptionDirty, setDescriptionDirty] = useState(false);
  const [confirmDiscardOpen, setConfirmDiscardOpen] = useState(false);

  const isIgnoredBackdropClick = (reason?: string) =>
    reason === 'backdropClick' && packageDetails.ignoreBackdropCloseRef.current;

  const handleClose = (_event?: unknown, reason?: string) => {
    if (isIgnoredBackdropClick(reason)) {
      return;
    }
    packageDetails.reset();
    onClose();
  };

  const handlePendingChangesCloseRequest = (_event?: unknown, reason?: string) => {
    if (!isIgnoredBackdropClick(reason)) {
      setConfirmDiscardOpen(true);
    }
  };

  const handleDiscardConfirmed = () => {
    setConfirmDiscardOpen(false);
    handleClose();
  };

  const header = (
    <Stack direction="row" alignItems="center" spacing={1} sx={{ minWidth: 0 }}>
      {SHOW_STEP_CHIP && (
        <Chip
          label={step.name}
          size="small"
          sx={(theme) => ({
            maxWidth: '100%',
            fontWeight: 600,
            bgcolor: stepColor,
            color: theme.palette.getContrastText(stepColor)
          })}
        />
      )}
      {SHOW_PACKAGE_ACTIONS && (
        <Box sx={{ flexShrink: 0, ml: 'auto' }}>
          <BoardCardActions
            card={card}
            cardDetails={packageDetails.details}
            onMenuOpen={packageDetails.load}
            onDetailsChanged={packageDetails.handleDetailsChanged}
            onPackageChanged={packageDetails.handlePackageChanged}
            onNestedDialogChange={packageDetails.handleNestedDialogChange}
            variant="button"
          />
        </Box>
      )}
    </Stack>
  );

  return (
    <>
      <EnhancedDialog
        open={open}
        onClose={handleClose}
        hasPendingChanges={titleDirty || descriptionDirty}
        onWithPendingChangesCloseRequest={handlePendingChangesCloseRequest}
        aria-label={packageDetails.title}
        maxWidth="lg"
        disableRestoreFocus
        title={header}
        dialogHeaderProps={{ titleTypographyProps, sxs: { title: { flex: 1, minWidth: 0 } } }}
        PaperProps={{ sx: { height: { md: 'min(85vh, 760px)' } } }}
      >
        <DialogBody sx={{ overflowY: { xs: 'auto', md: 'hidden' } }}>
          <CardDetails
            card={card}
            cardDetails={packageDetails.details}
            title={packageDetails.title}
            onSaveTitle={packageDetails.saveTitle}
            onTitleDirtyChange={setTitleDirty}
            description={packageDetails.description}
            onSaveDescription={packageDetails.saveDescription}
            onDescriptionDirtyChange={setDescriptionDirty}
            dueOn={SHOW_PACKAGE_DUE_DATE ? packageDetails.dueOn : undefined}
            onDueOnChange={SHOW_PACKAGE_DUE_DATE ? packageDetails.changeDueOn : undefined}
            savingDueOn={SHOW_PACKAGE_DUE_DATE ? packageDetails.savingDueOn : undefined}
            auditRefreshKey={packageDetails.auditRefreshKey}
            onRemoveAttachment={packageDetails.removeAttachment}
            onRemoveContentItem={packageDetails.removeContentItem}
            onAddComment={packageDetails.addComment}
            onResolveComment={packageDetails.resolveComment}
            onArchiveComment={packageDetails.archiveComment}
            showArchivedComments={packageDetails.showArchivedComments}
            onShowArchivedCommentsChange={packageDetails.changeShowArchivedComments}
          />
        </DialogBody>
      </EnhancedDialog>
      {/* Outside the dialog, which hands its own onClose to every child. */}
      <ConfirmDialog
        open={confirmDiscardOpen}
        title={formatMessage(messages.discardChanges)}
        onOk={handleDiscardConfirmed}
        onCancel={() => setConfirmDiscardOpen(false)}
      />
    </>
  );
};

export default PackageDetailsDialog;
