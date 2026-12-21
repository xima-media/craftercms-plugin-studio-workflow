import * as React from 'react';

import { Card, CardHeader, CardActions, Badge, Box, IconButton, Tooltip } from '@mui/material';
import AttachmentRoundedIcon from '@mui/icons-material/AttachmentRounded';
import { defineMessages, useIntl } from 'react-intl';

import CardRecord from '../types/CardRecord';
import BoardCardActions from './CardActions';
import PackageDetailsDialog, { SHOW_PACKAGE_ACTIONS } from './PackageDetailsDialog';
import { usePackageDetails } from '../hooks/usePackageDetails';
import { resolveStepColor } from '../colors';
import { UserInitialsAvatar, userDisplayName } from './users/studioUserDisplay';

export interface BoardCardProps {
  card: CardRecord;
  /** The step the package lies in, as its board column shows it. */
  step: { name: string; color?: string };
  detailsOpen?: boolean;
  onDetailsOpen?: () => void;
  onDetailsClose?: () => void;
  onPackageChanged?: () => void;
}

/**
 * Resolves a package color for CSS, also when it is no known swatch.
 *
 * @param color the stored color, a swatch ID or a CSS color, may be empty.
 * @returns the CSS color, undefined for no color.
 */
function coverColorForCss(color: string | undefined | null): string | undefined {
  if (color == null || typeof color !== 'string') return undefined;
  return resolveStepColor(color) || color.trim() || undefined;
}

const messages = defineMessages({
  attachments: {
    id: 'de.xima.craftercms.plugin.crafterwf.boardCard.attachments',
    defaultMessage: 'attachments'
  },
  createdBy: {
    id: 'de.xima.craftercms.plugin.crafterwf.boardCard.createdBy',
    defaultMessage: 'Created by {name}'
  }
});

/**
 * Card of a package on the board with its attachment count and the creator's avatar, opening
 * {@link PackageDetailsDialog} on click and showing the package menu while {@link SHOW_PACKAGE_ACTIONS} is set.
 *
 * @param props see {@link BoardCardProps}.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const BoardCard = ({
  card,
  step,
  detailsOpen = false,
  onDetailsOpen,
  onDetailsClose,
  onPackageChanged
}: BoardCardProps) => {
  const { formatMessage } = useIntl();
  const creator = card.createdBy;
  const packageDetails = usePackageDetails(card, {
    open: detailsOpen,
    onPackageChanged,
    onClose: onDetailsClose
  });

  const handleCardClick = () => {
    if (!detailsOpen) {
      onDetailsOpen?.();
    }
  };

  return (
    <>
      <Card
        elevation={0}
        onClick={handleCardClick}
        sx={(theme) => ({
          borderRadius: 2,
          border: `1px solid ${theme.palette.divider}`,
          borderTop: card.cover?.color ? `4px solid ${coverColorForCss(card.cover.color)}` : undefined,
          boxShadow: theme.shadows[1],
          cursor: 'pointer',
          transition: theme.transitions.create(['box-shadow', 'border-color'], {
            duration: theme.transitions.duration.short
          }),
          '&:hover': {
            boxShadow: theme.shadows[3],
            borderColor: 'action.hover'
          }
        })}
      >
        <CardHeader
          action={
            SHOW_PACKAGE_ACTIONS ? (
              <Box component="span" onClick={(event) => event.stopPropagation()} sx={{ display: 'inline-flex' }}>
                <BoardCardActions
                  card={card}
                  cardDetails={packageDetails.details}
                  onMenuOpen={packageDetails.load}
                  onDetailsChanged={packageDetails.handleDetailsChanged}
                  onPackageChanged={packageDetails.handlePackageChanged}
                  onNestedDialogChange={packageDetails.handleNestedDialogChange}
                />
              </Box>
            ) : undefined
          }
          title={card.name}
          titleTypographyProps={{ variant: 'body2', fontWeight: 600 }}
          sx={{ py: 1, '& .MuiCardHeader-action': { alignSelf: 'center', m: 0 } }}
        />
        {(card.badges.attachments > 0 || creator) && (
          <CardActions disableSpacing sx={{ pt: 0 }}>
            {card.badges.attachments > 0 && (
              <IconButton size="small" aria-label={formatMessage(messages.attachments)}>
                <Badge badgeContent={card.badges.attachments} color="primary">
                  <AttachmentRoundedIcon />
                </Badge>
              </IconButton>
            )}
            {creator && (
              <Tooltip title={formatMessage(messages.createdBy, { name: userDisplayName(creator) })}>
                <Box sx={{ ml: 'auto', display: 'inline-flex' }}>
                  <UserInitialsAvatar user={creator} size={24} />
                </Box>
              </Tooltip>
            )}
          </CardActions>
        )}
      </Card>

      <PackageDetailsDialog
        card={card}
        step={step}
        open={detailsOpen}
        onClose={() => onDetailsClose?.()}
        packageDetails={packageDetails}
      />
    </>
  );
};

export default BoardCard;
