import { createTheme, type Theme } from '@mui/material/styles';
import type { BrandThemeConfig } from './types';

/**
 * Rustoleum Home Brand Theme Configuration
 * 
 * Based on the Figma designs showing dark buttons with green accents
 * and a clean, modern aesthetic for home improvement products.
 */
export const rustoleumHomeConfig: BrandThemeConfig = {
  name: 'rustoleum-home',
  palette: {
    primary: {
      main: "#000000",        // Black primary from Figma designs
      light: "#333333",
      dark: "#000000",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#343839",        // Dark gray-green to match button styles
      light: "#434647",
      dark: "#2A2C2D",
      contrastText: "#ffffff",
    },
    accent: {
      main: "#8CE21E",        // Bright green accent from existing theme
      light: "#A8E84A",
      dark: "#6BB015",
      contrastText: "#000000",
    },
    background: {
      default: "#ffffff",
      paper: "#ffffff",
      primary: "#ffffff",
      secondary: "#F9FAFB",    // Light gray from existing theme
      tertiary: "#F4F4F4",
    },
    text: {
      primary: "#171F46",     // Dark blue-gray from existing theme
      secondary: "#232C2E",   // Secondary text color
      disabled: "#8B8FA3",
    },
    error: {
      main: "#FF0005",        // Red from existing theme
      light: "#FF4D4F",
      dark: "#CC0004",
    },
    warning: {
      main: "#FFA500",
      light: "#FFB733",
      dark: "#CC8400",
    },
    success: {
      main: "#8CE21E",        // Using the brand green for success
      light: "#A8E84A",
      dark: "#6BB015",
    },
    grey: {
      50: "#F9FAFB",
      100: "#F4F4F4",
      200: "#E5E5E5",
      300: "#8B8FA3",
      400: "#7E858E",
      500: "#232C2E",
      600: "#171F46",
      700: "#000000",
      800: "#000000",
      900: "#000000",
    },
  },
  typography: {
    fontFamily: {
      primary: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
      secondary: "Georgia, 'Times New Roman', Times, serif",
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
      borderRadius: 100,      // Fully rounded (pill-shaped) buttons from Figma designs
      padding: {
        small: "8px 16px",
        medium: "12px 20px",   // From existing theme
        large: "16px 32px",
      },
      variants: {
        primary: {
          backgroundColor: "#343839",    // Dark gray-green from Figma
          color: "#ffffff",
          hover: {
            backgroundColor: "#434647",
          },
          active: {
            backgroundColor: "#2A2C2D",
          },
          disabled: {
            backgroundColor: "#E5E5E5",
            color: "#8B8FA3",
          },
        },
        secondary: {
          backgroundColor: "#8CE21E",    // Bright green secondary from Figma
          color: "#000000",
          hover: {
            backgroundColor: "#7AD419",
          },
          active: {
            backgroundColor: "#6BB015",
          },
          disabled: {
            backgroundColor: "#E5E5E5",
            color: "#8B8FA3",
          },
        },
        tertiary: {
          backgroundColor: "#ffffff",    // White tertiary buttons
          color: "#000000",
          borderColor: "#000000",
          borderWidth: "1px",
          hover: {
            backgroundColor: "#F9FAFB",
          },
          active: {
            backgroundColor: "#F4F4F4",
          },
          disabled: {
            backgroundColor: "#ffffff",
            color: "#8B8FA3",
            borderColor: "#E5E5E5",
          },
        },
        ghost: {
          backgroundColor: "transparent",
          color: "#343839",
          hover: {
            backgroundColor: "#F9FAFB",
          },
          active: {
            backgroundColor: "#F4F4F4",
          },
          disabled: {
            backgroundColor: "transparent",
            color: "#8B8FA3",
          },
        },
        outline: {
          backgroundColor: "transparent",
          color: "#343839",
          borderColor: "#343839",
          borderWidth: "1px",
          hover: {
            backgroundColor: "#F9FAFB",
            borderColor: "#434647",
          },
          active: {
            backgroundColor: "#F4F4F4",
            borderColor: "#2A2C2D",
          },
          disabled: {
            backgroundColor: "transparent",
            color: "#8B8FA3",
            borderColor: "#E5E5E5",
          },
        },
      },
    },
    cards: {
      borderRadius: 12,
      shadow: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
      padding: "24px",
    },
    inputs: {
      borderRadius: 8,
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
 * Creates a complete MUI theme from the Rustoleum Home brand configuration
 */
export function createRustoleumHomeTheme(): Theme {
  const config = rustoleumHomeConfig;
  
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
export default rustoleumHomeConfig;
