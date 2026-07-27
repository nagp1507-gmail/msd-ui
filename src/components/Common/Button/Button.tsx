import MuiButton, { type ButtonProps as MuiButtonProps } from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

export interface AppButtonProps extends Omit<MuiButtonProps, 'variant' | 'color'> {
  appearance?: 'primary' | 'secondary' | 'text';
  loading?: boolean;
}

/**
 * Single button component for the whole app. `appearance` maps to the
 * design system's two flavors (primary / secondary) so callers never
 * choose raw MUI variant/color combinations themselves.
 */
export function Button({ appearance = 'primary', loading, disabled, children, ...rest }: AppButtonProps) {
  const variant = appearance === 'text' ? 'text' : appearance === 'secondary' ? 'outlined' : 'contained';
  const color = appearance === 'secondary' ? 'primary' : appearance === 'text' ? 'primary' : 'secondary';

  return (
    <MuiButton
      variant={variant}
      color={color}
      disabled={disabled || loading}
      startIcon={loading ? <CircularProgress size={16} color="inherit" /> : rest.startIcon}
      {...rest}
    >
      {children}
    </MuiButton>
  );
}
