import type { ReactNode } from 'react';
import Grid from '@mui/material/Grid2';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';

export interface LabeledFieldProps {
  label: ReactNode;
  helpText?: string;
  children: ReactNode;
}

/**
 * Renders a single form field the way enterprise banking search screens
 * do: a bold label on the left, the control on the right, and (when the
 * field has explanatory copy) a small "?" tooltip icon instead of helper
 * text underneath. Every field in DynamicSearchForm goes through this
 * wrapper so the label/control alignment stays perfectly consistent.
 */
export function LabeledField({ label, helpText, children }: LabeledFieldProps) {
  return (
    <Grid container spacing={1.5} alignItems="center" wrap="nowrap">
      <Grid size={5}>
        <Typography
          variant="subtitle1"
          fontWeight={600}
          color="text.primary"
          noWrap
          sx={{ fontSize: '1.25rem' }}  // change 1rem to whatever size you want (e.g. '15px', '1.1rem')
        >
          {label}
        </Typography>
      </Grid>
      <Grid size={helpText ? 6 : 7}>
        <Box>{children}</Box>
      </Grid>
      {helpText && (
        <Grid size={1} display="flex" justifyContent="center">
          <Tooltip title={helpText} arrow placement="top">
            <IconButton size="small" sx={{ color: 'text.disabled' }}>
              <HelpOutlineIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Grid>
      )}
    </Grid>
  );
}
