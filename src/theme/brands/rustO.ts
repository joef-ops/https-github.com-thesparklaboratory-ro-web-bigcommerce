import type { BrandThemeConfig } from "../types";
import { BrandName } from "../types";
import { masterThemeConfig } from "../masterTheme";

/**
 * Rust-O Brand Theme
 * 
 * Industrial-focused theme with bold orange and black colors,
 * representing the professional rust removal and industrial coating products.
 */
export const rustOTheme: BrandThemeConfig = {
  name: BrandName.RUST_O,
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
    ...masterThemeConfig.typography,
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
  spacing: masterThemeConfig.spacing,
  breakpoints: masterThemeConfig.breakpoints,
};
