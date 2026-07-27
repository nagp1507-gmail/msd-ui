import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { APP_LABELS } from '@constants/labels';

/**
 * Slim footer bar pinned to the bottom of the app shell, matching the
 * dark navy strip used across enterprise banking consoles.
 */
export function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: 'primary.dark',
        color: 'rgba(255,255,255,0.85)',
        textAlign: 'center',
        py: 1,
      }}
    >
      <Typography variant="caption">
        © {new Date().getFullYear()} {APP_LABELS.instituteName}
      </Typography>
    </Box>
  );
}
