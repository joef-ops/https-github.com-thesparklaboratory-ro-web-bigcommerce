import { createTheme, type Theme } from '@mui/material/styles';
import type { BrandThemeConfig } from './types';

/**
 * WipeNew Brand Theme Configuration
 * 
 * Automotive-focused theme with racing-inspired colors,
 * bold typography, and performance-oriented aesthetics for car care products.
 */
export const wipeNewConfig: BrandThemeConfig = {
  name: 'wipe-new',
  palette: {
    primary: {
      main: "#FF3333",        // Racing red
      light: "#FF6666",
      dark: "#CC0000",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#1A1A1A",        // Charcoal black
      light: "#333333",
      dark: "#000000",
      contrastText: "#ffffff",
    },
    accent: {
      main: "#FFD700",        // Racing yellow/gold
      light: "#FFDD33",
      dark: "#E6C200",
      contrastText: "#000000",
    },
    background: {
      default: "#ffffff",
      paper: "#ffffff",
      primary: "#ffffff",
      secondary: "#F5F5F5",
      tertiary: "#EEEEEE",
    },
    text: {
      primary: "#1A1A1A",
      secondary: "#666666",
      disabled: "#AAAAAA",
    },
    error: {
      main: "#FF0000",
      light: "#FF4D4D",
      dark: "#CC0000",
    },
    warning: {
      main: "#FF8C00",
      light: "#FFA500",
      dark: "#CC7000",
    },
    success: {
      main: "#00CC44",
      light: "#33DD66",
      dark: "#009933",
    },
    grey: {
      50: "#F9F9F9",
      100: "#F5F5F5",
      200: "#EEEEEE",
      300: "#DDDDDD",
      400: "#AAAAAA",
      500: "#888888",
      600: "#666666",
      700: "#444444",
      800: "#333333",
      900: "#1A1A1A",
    },
  },
  typography: {
    fontFamily: {
      primary: "'Roboto', 'Arial', sans-serif",
      secondary: "'Roboto Condensed', 'Arial Narrow', sans-serif",
    },
    fontWeights: {
      light: 300,
      regular: 400,
      medium: 500,
      semiBold: 600,
      bold: 700,
      extraBold: 900,
    },
  },
  components: {
    buttons: {
      borderRadius: 6,        // Sharp, automotive-inspired edges
      padding: {
        small: "8px 16px",
        medium: "12px 24px",
        large: "16px 32px",
      },
      variants: {
        primary: {
          backgroundColor: "#FF3333",
          color: "#ffffff",
          hover: {
            backgroundColor: "#E62E2E",
          },
          active: {
            backgroundColor: "#CC0000",
          },
          disabled: {
            backgroundColor: "#EEEEEE",
            color: "#AAAAAA",
          },
        },
        secondary: {
          backgroundColor: "#1A1A1A",
          color: "#ffffff",
          hover: {
            backgroundColor: "#333333",
          },
          active: {
            backgroundColor: "#000000",
          },
          disabled: {
            backgroundColor: "#EEEEEE",
            color: "#AAAAAA",
          },
        },
        tertiary: {
          backgroundColor: "#ffffff",
          color: "#1A1A1A",
          borderColor: "#1A1A1A",
          borderWidth: "2px",
          hover: {
            backgroundColor: "#F5F5F5",
          },
          active: {
            backgroundColor: "#EEEEEE",
          },
          disabled: {
            backgroundColor: "#ffffff",
            color: "#AAAAAA",
            borderColor: "#DDDDDD",
          },
        },
        ghost: {
          backgroundColor: "transparent",
          color: "#FF3333",
          hover: {
            backgroundColor: "#FFF5F5",
          },
          active: {
            backgroundColor: "#FFEBEB",
          },
          disabled: {
            backgroundColor: "transparent",
            color: "#AAAAAA",
          },
        },
        outline: {
          backgroundColor: "transparent",
          color: "#FF3333",
          borderColor: "#FF3333",
          borderWidth: "2px",
          hover: {
            backgroundColor: "#FFF5F5",
            borderColor: "#E62E2E",
          },
          active: {
            backgroundColor: "#FFEBEB",
            borderColor: "#CC0000",
          },
          disabled: {
            backgroundColor: "transparent",
            color: "#AAAAAA",
            borderColor: "#DDDDDD",
          },
        },
      },
    },
    cards: {
      borderRadius: 8,
      shadow: "0 2px 8px 0 rgb(0 0 0 / 0.15), 0 1px 3px 0 rgb(0 0 0 / 0.1)",
      padding: "20px",
    },
    inputs: {
      borderRadius: 6,
      borderWidth: "2px",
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
 * Creates a complete MUI theme from the WipeNew brand configuration
 */
export function createWipeNewTheme(): Theme {
  const config = wipeNewConfig;
  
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
export default wipeNewConfig;
