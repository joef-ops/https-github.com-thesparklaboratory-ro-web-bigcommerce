import { createTheme, type Theme } from '@mui/material/styles';
import type { BrandThemeConfig } from './types';

/**
 * Rust-O Brand Theme Configuration
 * 
 * Industrial-focused theme with bold orange and black colors,
 * representing the professional rust removal and industrial coating products.
 */
export const rustOConfig: BrandThemeConfig = {
  name: 'rust-o',
  palette: {
    primary: {
      main: "#FF6600",        // Bold orange primary
      light: "#FF8533",
      dark: "#E55A00",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#2D2D2D",        // Dark charcoal
      light: "#4A4A4A",
      dark: "#1A1A1A",
      contrastText: "#ffffff",
    },
    accent: {
      main: "#FFB366",        // Light orange accent
      light: "#FFCC99",
      dark: "#E5A05C",
      contrastText: "#000000",
    },
    background: {
      default: "#ffffff",
      paper: "#ffffff",
      primary: "#ffffff",
      secondary: "#F8F8F8",
      tertiary: "#F0F0F0",
    },
    text: {
      primary: "#2D2D2D",
      secondary: "#5A5A5A",
      disabled: "#9E9E9E",
    },
    error: {
      main: "#D32F2F",
      light: "#EF5350",
      dark: "#C62828",
    },
    warning: {
      main: "#FF9800",
      light: "#FFB74D",
      dark: "#F57C00",
    },
    success: {
      main: "#388E3C",
      light: "#66BB6A",
      dark: "#2E7D32",
    },
    grey: {
      50: "#FAFAFA",
      100: "#F5F5F5",
      200: "#EEEEEE",
      300: "#E0E0E0",
      400: "#BDBDBD",
      500: "#9E9E9E",
      600: "#757575",
      700: "#616161",
      800: "#424242",
      900: "#2D2D2D",
    },
  },
  typography: {
    fontFamily: {
      primary: "'Open Sans', 'Helvetica Neue', Arial, sans-serif",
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
      borderRadius: 8,        // Moderate border radius for industrial feel
      padding: {
        small: "10px 16px",
        medium: "14px 24px",
        large: "18px 32px",
      },
      variants: {
        primary: {
          backgroundColor: "#FF6600",
          color: "#ffffff",
          hover: {
            backgroundColor: "#E55A00",
          },
          active: {
            backgroundColor: "#CC4D00",
          },
          disabled: {
            backgroundColor: "#F0F0F0",
            color: "#9E9E9E",
          },
        },
        secondary: {
          backgroundColor: "#2D2D2D",
          color: "#ffffff",
          hover: {
            backgroundColor: "#4A4A4A",
          },
          active: {
            backgroundColor: "#1A1A1A",
          },
          disabled: {
            backgroundColor: "#F0F0F0",
            color: "#9E9E9E",
          },
        },
        tertiary: {
          backgroundColor: "#ffffff",
          color: "#2D2D2D",
          borderColor: "#2D2D2D",
          borderWidth: "1px",
          hover: {
            backgroundColor: "#F8F8F8",
          },
          active: {
            backgroundColor: "#F0F0F0",
          },
          disabled: {
            backgroundColor: "#ffffff",
            color: "#9E9E9E",
            borderColor: "#E0E0E0",
          },
        },
        ghost: {
          backgroundColor: "transparent",
          color: "#FF6600",
          hover: {
            backgroundColor: "#FFF3E0",
          },
          active: {
            backgroundColor: "#FFE0B3",
          },
          disabled: {
            backgroundColor: "transparent",
            color: "#9E9E9E",
          },
        },
        outline: {
          backgroundColor: "transparent",
          color: "#FF6600",
          borderColor: "#FF6600",
          borderWidth: "1px",
          hover: {
            backgroundColor: "#FFF3E0",
            borderColor: "#E55A00",
          },
          active: {
            backgroundColor: "#FFE0B3",
            borderColor: "#CC4D00",
          },
          disabled: {
            backgroundColor: "transparent",
            color: "#9E9E9E",
            borderColor: "#E0E0E0",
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
 * Creates a complete MUI theme from the Rust-O brand configuration
 */
export function createRustOTheme(): Theme {
  const config = rustOConfig;
  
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
export default rustOConfig;
