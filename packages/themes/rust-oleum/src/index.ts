import { createTheme, type Theme } from '@mui/material/styles';
import type { BrandThemeConfig } from './types';

/**
 * Rust-Oleum Brand Theme Configuration
 * 
 * Professional-grade theme with navy blue and orange colors,
 * representing the flagship Rust-Oleum brand for industrial and professional coatings.
 */
export const rustOleumConfig: BrandThemeConfig = {
  name: 'rust-oleum',
  palette: {
    primary: {
      main: "#1E3A8A",        // Navy blue primary
      light: "#3B82F6",
      dark: "#1E40AF",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#EA580C",        // Rust-Oleum orange
      light: "#FB923C",
      dark: "#C2410C",
      contrastText: "#ffffff",
    },
    accent: {
      main: "#F59E0B",        // Amber accent
      light: "#FCD34D",
      dark: "#D97706",
      contrastText: "#000000",
    },
    background: {
      default: "#ffffff",
      paper: "#ffffff",
      primary: "#ffffff",
      secondary: "#F8FAFC",
      tertiary: "#F1F5F9",
    },
    text: {
      primary: "#1E293B",
      secondary: "#475569",
      disabled: "#94A3B8",
    },
    error: {
      main: "#DC2626",
      light: "#EF4444",
      dark: "#B91C1C",
    },
    warning: {
      main: "#F59E0B",
      light: "#FCD34D",
      dark: "#D97706",
    },
    success: {
      main: "#059669",
      light: "#10B981",
      dark: "#047857",
    },
    grey: {
      50: "#F8FAFC",
      100: "#F1F5F9",
      200: "#E2E8F0",
      300: "#CBD5E1",
      400: "#94A3B8",
      500: "#64748B",
      600: "#475569",
      700: "#334155",
      800: "#1E293B",
      900: "#0F172A",
    },
  },
  typography: {
    fontFamily: {
      primary: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
      secondary: "'Roboto Slab', Georgia, serif",
    },
    fontWeights: {
      light: 300,
      regular: 400,
      medium: 500,
      semiBold: 600,
      bold: 700,
      extraBold: 800,
    },
  },
  components: {
    buttons: {
      borderRadius: 6,        // Professional rectangular buttons
      padding: {
        small: "10px 16px",
        medium: "14px 20px",
        large: "18px 28px",
      },
      variants: {
        primary: {
          backgroundColor: "#1E3A8A",
          color: "#ffffff",
          hover: {
            backgroundColor: "#1E40AF",
          },
          active: {
            backgroundColor: "#1D4ED8",
          },
          disabled: {
            backgroundColor: "#F1F5F9",
            color: "#94A3B8",
          },
        },
        secondary: {
          backgroundColor: "#EA580C",
          color: "#ffffff",
          hover: {
            backgroundColor: "#DC2626",
          },
          active: {
            backgroundColor: "#C2410C",
          },
          disabled: {
            backgroundColor: "#F1F5F9",
            color: "#94A3B8",
          },
        },
        tertiary: {
          backgroundColor: "#ffffff",
          color: "#1E3A8A",
          borderColor: "#1E3A8A",
          borderWidth: "1px",
          hover: {
            backgroundColor: "#F8FAFC",
          },
          active: {
            backgroundColor: "#F1F5F9",
          },
          disabled: {
            backgroundColor: "#ffffff",
            color: "#94A3B8",
            borderColor: "#E2E8F0",
          },
        },
        ghost: {
          backgroundColor: "transparent",
          color: "#1E3A8A",
          hover: {
            backgroundColor: "#F8FAFC",
          },
          active: {
            backgroundColor: "#F1F5F9",
          },
          disabled: {
            backgroundColor: "transparent",
            color: "#94A3B8",
          },
        },
        outline: {
          backgroundColor: "transparent",
          color: "#EA580C",
          borderColor: "#EA580C",
          borderWidth: "1px",
          hover: {
            backgroundColor: "#FEF3F2",
            borderColor: "#DC2626",
          },
          active: {
            backgroundColor: "#FEE2E2",
            borderColor: "#C2410C",
          },
          disabled: {
            backgroundColor: "transparent",
            color: "#94A3B8",
            borderColor: "#E2E8F0",
          },
        },
      },
    },
    cards: {
      borderRadius: 8,
      shadow: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
      padding: "24px",
    },
    inputs: {
      borderRadius: 6,
      borderWidth: "1px",
      padding: "12px 16px",
    },
  },
  spacing: {
    base: 8,
    scale: [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 56, 64],
  },
  breakpoints: {
    xs: 0,
    sm: 600,
    md: 900,
    lg: 1200,
    xl: 1536,
  },
};

/**
 * Creates a complete MUI theme from the Rust-Oleum brand configuration
 */
export function createRustOleumTheme(): Theme {
  const config = rustOleumConfig;
  
  return createTheme({
    palette: {
      primary: {
        main: config.palette.primary.main,
        light: config.palette.primary.light!,
        dark: config.palette.primary.dark!,
        contrastText: config.palette.primary.contrastText!,
      },
      secondary: {
        main: config.palette.secondary.main,
        light: config.palette.secondary.light!,
        dark: config.palette.secondary.dark!,
        contrastText: config.palette.secondary.contrastText!,
      },
      background: {
        default: config.palette.background.default,
        paper: config.palette.background.paper,
      },
      text: {
        primary: config.palette.text.primary,
        secondary: config.palette.text.secondary,
        disabled: config.palette.text.disabled!,
      },
      error: {
        main: config.palette.error.main,
        light: config.palette.error.light!,
        dark: config.palette.error.dark!,
      },
      grey: config.palette.grey,
    },
    typography: {
      fontFamily: config.typography.fontFamily.primary,
    },
    shape: {
      borderRadius: config.components.buttons.borderRadius,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: ({ theme, ownerState }) => {
            const variant = ownerState.variant as keyof typeof config.components.buttons.variants;
            const size = ownerState.size || 'medium';
            const variantConfig = config.components.buttons.variants[variant];
            
            if (!variantConfig) return {};
            
            return {
              borderRadius: config.components.buttons.borderRadius,
              padding: config.components.buttons.padding[size as keyof typeof config.components.buttons.padding],
              backgroundColor: variantConfig.backgroundColor,
              color: variantConfig.color,
              border: variantConfig.borderWidth ? `${variantConfig.borderWidth} solid ${variantConfig.borderColor}` : 'none',
              textTransform: 'none',
              fontWeight: config.typography.fontWeights.medium,
              
              '&:hover': {
                backgroundColor: variantConfig.hover.backgroundColor,
                color: variantConfig.hover.color || variantConfig.color,
                borderColor: variantConfig.hover.borderColor || variantConfig.borderColor,
              },
              
              '&:active': {
                backgroundColor: variantConfig.active.backgroundColor,
                color: variantConfig.active.color || variantConfig.color,
                borderColor: variantConfig.active.borderColor || variantConfig.borderColor,
              },
              
              '&:disabled': {
                backgroundColor: variantConfig.disabled.backgroundColor,
                color: variantConfig.disabled.color,
                borderColor: variantConfig.disabled.borderColor || variantConfig.borderColor,
              },
            };
          },
        },
        variants: [
          {
            props: { variant: 'primary' as any },
            style: {},
          },
          {
            props: { variant: 'secondary' as any },
            style: {},
          },
          {
            props: { variant: 'tertiary' as any },
            style: {},
          },
          {
            props: { variant: 'ghost' as any },
            style: {},
          },
          {
            props: { variant: 'outline' as any },
            style: {},
          },
        ],
      },
    },
  });
}

export * from './types';
export default rustOleumConfig;
