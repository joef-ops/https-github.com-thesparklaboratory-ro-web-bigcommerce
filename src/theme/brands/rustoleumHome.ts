import type { BrandThemeConfig } from "../types";
import { BrandName } from "../types";
import { masterThemeConfig } from "../masterTheme";

/**
 * Rustoleum Home Brand Theme
 * 
 * Based on the Figma designs showing dark buttons with green accents
 * and a clean, modern aesthetic for home improvement products.
 */
export const rustoleumHomeTheme: BrandThemeConfig = {
  name: BrandName.RUSTOLEUM_HOME,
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
    ...masterThemeConfig.typography,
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
  spacing: masterThemeConfig.spacing,
  breakpoints: masterThemeConfig.breakpoints,
};
