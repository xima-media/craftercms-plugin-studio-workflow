/**
 * Labels, display names and avatars of Studio users, shared by every view that shows a user. Avatars use Studio's own
 * initials and color, so a user looks the same as in Studio's dashboard.
 *
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */

import * as React from 'react';

import { Avatar, Stack, Typography } from '@mui/material';

import { getInitials, toColor } from '@craftercms/studio-ui/utils/string';

/** A user as the plugin's responses and Studio's user list name them. */
export interface Person {
  username: string;
  /** Null or missing when Studio does not know the user or has no first name. */
  firstName?: string | null;
  /** Null or missing when Studio does not know the user or has no last name. */
  lastName?: string | null;
}

/**
 * Builds the avatar initials the way Studio's dashboard does, from first and last name or else from the username.
 *
 * @param user the user to abbreviate.
 * @returns the upper case initials.
 */
function avatarInitials(user: Person): string {
  const firstName = user.firstName?.trim();
  const lastName = user.lastName?.trim();
  if (firstName && lastName) {
    return getInitials({ username: user.username, firstName, lastName, avatar: '' });
  }
  return getInitials(firstName || lastName || user.username);
}

/**
 * Round avatar with the user's initials on the color Studio derives from the username, with the text color the theme
 * picks for it.
 *
 * @param props the user and the diameter in pixels, 24 when omitted.
 */
export function UserInitialsAvatar({ user, size = 24 }: { user: Person; size?: number }) {
  const backgroundColor = toColor(user.username);

  return (
    <Avatar
      sx={(theme) => ({
        width: size,
        height: size,
        fontSize: Math.max(10, Math.round(size * 0.42)),
        bgcolor: backgroundColor,
        color: theme.palette.getContrastText(backgroundColor)
      })}
    >
      {avatarInitials(user)}
    </Avatar>
  );
}

/**
 * Names a user with first and last name followed by the username, as the mention picker lists them.
 *
 * @param user the user to name.
 * @returns `First Last (username)`, or the username alone without a name.
 */
export function userLabel(user: Person): string {
  const name = [user.firstName, user.lastName].filter(Boolean).join(' ').trim();
  return name ? `${name} (${user.username})` : user.username;
}

/**
 * Names a user with first and last name.
 *
 * @param user the user to name.
 * @returns `First Last`, or the username when Studio has no name for the user.
 */
export function userDisplayName(user: Person): string {
  const name = [user.firstName, user.lastName].filter(Boolean).join(' ').trim();
  return name || user.username;
}

/**
 * Avatar with a label beside it, the label cut off with an ellipsis when it does not fit.
 *
 * @param props the user, the label, {@link userLabel} when omitted, the avatar size and the label's typography.
 */
export function UserAvatarLabel({
  user,
  label,
  size = 24,
  typographyVariant = 'body2',
  fontWeight
}: {
  user: Person;
  label?: string;
  size?: number;
  typographyVariant?: 'body2' | 'caption' | 'subtitle2';
  fontWeight?: number | string;
}) {
  const display = label ?? userLabel(user);
  return (
    <Stack direction="row" spacing={0.75} alignItems="center" sx={{ minWidth: 0 }}>
      <UserInitialsAvatar user={user} size={size} />
      <Typography variant={typographyVariant} fontWeight={fontWeight} noWrap sx={{ minWidth: 0 }}>
        {display}
      </Typography>
    </Stack>
  );
}
