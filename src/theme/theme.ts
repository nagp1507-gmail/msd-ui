import { createTheme, type ThemeOptions } from '@mui/material/styles';

/**
 * Central design tokens for the application.
 * Any visual change (color, spacing, radius, typography) should be made here
 * and nowhere else, so the whole app stays consistent and themeable.
 */
export const colorTokens = {
  navy: {
    900: '#0A1E3F',
    800: '#0F2A54',
    700: '#153868',
    600: '#1C4680',
  },
  accent: {
    main: '#1565C0',
    light: '#4C8DDA',
    dark: '#0D47A1',
  },
  surface: {
    default: '#FFFFFF',
    subtle: '#F5F7FA',
    border: '#E1E5EB',
    formTint: '#E4ECF2',
    inputBorder: '#C7D3DC',
  },
  text: {
    primary: '#1A2233',
    secondary: '#5B6472',
    disabled: '#9AA3AF',
    inverse: '#FFFFFF',
  },
  status: {
    success: '#1B8A5A',
    successBg: '#E6F4EC',
    warning: '#B7791F',
    warningBg: '#FCF3E3',
    error: '#C0362C',
    errorBg: '#FBEAE9',
    info: '#1565C0',
    infoBg: '#E8F1FB',
    neutral: '#5B6472',
    neutralBg: '#EEF1F4',
  },
} as const;

export const spacingUnit = 8;

export const radiusTokens = {
  sm: 4,
  md: 8,
  lg: 12,
};

export const fontTokens = {
  fontFamily: '"Inter", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  monoFontFamily: '"Roboto Mono", "SFMono-Regular", Consolas, monospace',
};

const baseThemeOptions: ThemeOptions = {
  palette: {
    mode: 'light',
    primary: {
      main: colorTokens.navy[800],
      dark: colorTokens.navy[900],
      light: colorTokens.navy[600],
      contrastText: colorTokens.text.inverse,
    },
    secondary: {
      main: colorTokens.accent.main,
      dark: colorTokens.accent.dark,
      light: colorTokens.accent.light,
      contrastText: colorTokens.text.inverse,
    },
    background: {
      default: colorTokens.surface.subtle,
      paper: colorTokens.surface.default,
    },
    text: {
      primary: colorTokens.text.primary,
      secondary: colorTokens.text.secondary,
      disabled: colorTokens.text.disabled,
    },
    success: { main: colorTokens.status.success },
    warning: { main: colorTokens.status.warning },
    error: { main: colorTokens.status.error },
    info: { main: colorTokens.status.info },
    divider: colorTokens.surface.border,
  },
  spacing: spacingUnit,
  shape: {
    borderRadius: radiusTokens.md,
  },
  typography: {
    fontFamily: fontTokens.fontFamily,
    h1: { fontSize: '1.75rem', fontWeight: 600 },
    h2: { fontSize: '1.5rem', fontWeight: 600 },
    h3: { fontSize: '1.25rem', fontWeight: 600 },
    h4: { fontSize: '1.125rem', fontWeight: 600 },
    subtitle1: { fontSize: '0.9375rem', fontWeight: 500 },
    body1: { fontSize: '0.875rem' },
    body2: { fontSize: '0.8125rem' },
    button: { fontWeight: 600, textTransform: 'none' },
    caption: { fontSize: '0.75rem' },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: radiusTokens.sm,
          boxShadow: 'none',
          paddingInline: 16,
        },
        containedPrimary: {
          '&:hover': { boxShadow: 'none' },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 2px rgba(16, 24, 40, 0.06)',
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        size: 'small',
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: radiusTokens.sm,
          backgroundColor: colorTokens.surface.default,
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: colorTokens.surface.inputBorder,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: radiusTokens.sm,
        },
      },
    },
  },
};

export const appTheme = createTheme(baseThemeOptions);

/**
 * Placeholder for future dark theme support.
 * Keeping this here means the rest of the app never needs to know
 * how dark mode is implemented; only this factory needs to change.
 */
export const darkThemeOptions: ThemeOptions = {
  ...baseThemeOptions,
  palette: {
    ...baseThemeOptions.palette,
    mode: 'dark',
  },
};
