import type { BrandThemeConfig } from "../types";
import { BrandName } from "../types";
import { masterThemeConfig } from "../masterTheme";

/**
 * WipeNew Brand Theme
 * 
 * Automotive-focused theme with racing-inspired colors,
 * bold typography, and performance-oriented aesthetics for car care products.
 */
export const wipeNewTheme: BrandThemeConfig = {
  name: BrandName.WIPENEW,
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
    ...masterThemeConfig.typography,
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
  spacing: masterThemeConfig.spacing,
  breakpoints: masterThemeConfig.breakpoints,
};
