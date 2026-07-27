import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import type { ReactNode } from 'react';

export interface EmptyStateProps {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
}

/** Reusable empty / initial state panel, used both before and after a search. */
export function EmptyState({ title, subtitle, icon }: EmptyStateProps) {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      textAlign="center"
      py={8}
      px={2}
      color="text.secondary"
    >
      {icon ?? <SearchOffIcon sx={{ fontSize: 48, mb: 1.5, color: 'text.disabled' }} />}
      <Typography variant="subtitle1" color="text.primary" gutterBottom>
        {title}
      </Typography>
      {subtitle && <Typography variant="body2">{subtitle}</Typography>}
    </Box>
  );
}
