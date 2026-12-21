import * as React from 'react';
import { useEffect, useId, useState } from 'react';

import { Box, IconButton, Stack, TextField, Tooltip, Typography, TypographyProps } from '@mui/material';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { useIntl } from 'react-intl';

import { commonMessages } from '../i18n/commonMessages';

// Read by screen readers only, as MUI's visuallyHidden does.
const visuallyHiddenSx = {
  border: 0,
  clip: 'rect(0 0 0 0)',
  height: '1px',
  margin: '-1px',
  overflow: 'hidden',
  padding: 0,
  position: 'absolute',
  whiteSpace: 'nowrap',
  width: '1px'
} as const;

export interface InlineEditableTextProps {
  /** The saved value, shown while not editing and the start value of each edit. */
  value: string;
  /** Saves the trimmed value, which differs from the saved one, and calls `onComplete` once saved or failed. */
  onSave: (value: string, onComplete: () => void) => void;
  /** Names the input and describes the shown text for screen readers, whose name stays the visible text. */
  label: string;
  /** Shown instead of an empty value. */
  placeholder?: string;
  /** Edits several lines, Enter then starts a new line instead of confirming. */
  multiline?: boolean;
  /** Whether confirming an empty value saves it; otherwise it keeps the saved value. */
  allowEmpty?: boolean;
  maxLength?: number;
  /** Typography of the shown value and of the input text. */
  variant?: TypographyProps['variant'];
  fontWeight?: number;
  /** Told whether the input is open with a value that differs from the saved one, and false on unmount; keep it stable. */
  onDirtyChange?: (dirty: boolean) => void;
}

/**
 * Text that turns into an input on click, Enter or Space, as in Jira: tinted grey on hover, saved with the check button
 * or, on a single line, with Enter, and dropped with the cancel button or Escape. Escape stops there, so a surrounding
 * dialog stays open.
 *
 * @param props see {@link InlineEditableTextProps}.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
const InlineEditableText = ({
  value,
  onSave,
  label,
  placeholder,
  multiline = false,
  allowEmpty = false,
  maxLength,
  variant = 'body2',
  fontWeight,
  onDirtyChange
}: InlineEditableTextProps) => {
  const { formatMessage } = useIntl();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const [saving, setSaving] = useState(false);
  const labelId = useId();

  useEffect(() => {
    if (!editing) {
      setDraft(value);
    }
  }, [value, editing]);

  const dirty = editing && draft.trim() !== value.trim();
  useEffect(() => {
    onDirtyChange?.(dirty);
    return () => onDirtyChange?.(false);
  }, [dirty, onDirtyChange]);

  const startEditing = () => {
    setDraft(value);
    setEditing(true);
  };

  const cancel = () => {
    setDraft(value);
    setEditing(false);
  };

  const confirm = () => {
    const trimmed = draft.trim();
    if (trimmed === value.trim() || (!trimmed && !allowEmpty)) {
      cancel();
      return;
    }
    setSaving(true);
    onSave(trimmed, () => {
      setSaving(false);
      setEditing(false);
    });
  };

  const handleInputKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      // Keeps a surrounding dialog from closing on the same key.
      event.stopPropagation();
      cancel();
    } else if (event.key === 'Enter' && !multiline) {
      event.preventDefault();
      confirm();
    }
  };

  const handleTextKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      startEditing();
    }
  };

  if (editing) {
    return (
      <Stack spacing={0.75} sx={{ minWidth: 0 }}>
        <TextField
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleInputKeyDown}
          disabled={saving}
          multiline={multiline}
          minRows={multiline ? 3 : undefined}
          maxRows={multiline ? 12 : undefined}
          fullWidth
          size="small"
          autoFocus
          placeholder={placeholder}
          slotProps={{
            htmlInput: { maxLength, 'aria-label': label },
            input: { sx: { typography: variant, fontWeight } }
          }}
        />
        <Stack direction="row" spacing={0.5} justifyContent="flex-end">
          <Tooltip title={formatMessage(commonMessages.save)}>
            <span>
              <IconButton
                size="small"
                color="primary"
                onClick={confirm}
                disabled={saving}
                aria-label={formatMessage(commonMessages.save)}
              >
                <CheckRoundedIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
          <Tooltip title={formatMessage(commonMessages.cancel)}>
            <span>
              <IconButton
                size="small"
                onClick={cancel}
                disabled={saving}
                aria-label={formatMessage(commonMessages.cancel)}
              >
                <CloseRoundedIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
        </Stack>
      </Stack>
    );
  }

  const empty = !value.trim();
  return (
    <Box sx={{ minWidth: 0 }}>
      <Box
        role="button"
        tabIndex={0}
        aria-describedby={labelId}
        onClick={startEditing}
        onKeyDown={handleTextKeyDown}
        sx={(theme) => ({
          mx: -0.75,
          px: 0.75,
          py: 0.5,
          minWidth: 0,
          borderRadius: 1,
          cursor: 'text',
          transition: theme.transitions.create('background-color', { duration: theme.transitions.duration.shortest }),
          '&:hover': { bgcolor: 'action.hover' },
          '&:focus-visible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 0 }
        })}
      >
        <Typography
          variant={variant}
          fontWeight={fontWeight}
          color={empty ? 'text.secondary' : 'text.primary'}
          sx={{ whiteSpace: multiline ? 'pre-wrap' : undefined, wordBreak: 'break-word', overflowWrap: 'anywhere' }}
        >
          {empty ? placeholder : value}
        </Typography>
      </Box>
      {/* Outside the button, so the label describes the text instead of becoming part of its name. */}
      <Box component="span" id={labelId} sx={visuallyHiddenSx}>
        {label}
      </Box>
    </Box>
  );
};

export default InlineEditableText;
