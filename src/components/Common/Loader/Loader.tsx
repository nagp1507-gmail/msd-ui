import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';

export interface LoaderProps {
  label?: string;
  fullHeight?: boolean;
}

/** Single loading indicator used everywhere in the app for consistency. */
export function Loader({ label = 'Loading...', fullHeight = false }: LoaderProps) {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      gap={1.5}
      py={fullHeight ? 0 : 6}
      minHeight={fullHeight ? '100%' : undefined}
    >
      <CircularProgress size={32} color="secondary" />
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
    </Box>
  );
}
