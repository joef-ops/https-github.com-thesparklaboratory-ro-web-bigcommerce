import type { ThemeOptions } from "@mui/material/styles";
import type { BrandThemeConfig } from "./types";
import { BrandName } from "./types";

/**
 * Master Theme Configuration
 * 
 * This defines the base theme structure that all brand themes will extend.
 * It provides sensible defaults and ensures consistency across all brands.
 */
export const masterThemeConfig: Omit<BrandThemeConfig, 'name'> = {
  palette: {
    primary: {
      main: "#000000",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#6c757d",
      contrastText: "#ffffff",
    },
    background: {
      default: "#ffffff",
      paper: "#ffffff",
      primary: "#ffffff",
      secondary: "#f8f9fa",
    },
    text: {
      primary: "#212529",
      secondary: "#6c757d",
      disabled: "#adb5bd",
    },
    error: {
      main: "#dc3545",
      light: "#f8d7da",
      dark: "#721c24",
    },
    warning: {
      main: "#ffc107",
      light: "#fff3cd",
      dark: "#856404",
    },
    success: {
      main: "#28a745",
      light: "#d4edda",
      dark: "#155724",
    },
    grey: {
      50: "#f8f9fa",
      100: "#e9ecef",
      200: "#dee2e6",
      300: "#ced4da",
      400: "#adb5bd",
      500: "#6c757d",
      600: "#495057",
      700: "#343a40",
      800: "#212529",
      900: "#000000",
    },
  },
  typography: {
    fontFamily: {
      primary: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
      secondary: "Georgia, 'Times New Roman', Times, serif",
      monospace: "'SF Mono', Monaco, Inconsolata, 'Roboto Mono', Consolas, 'Courier New', monospace",
    },
    fontWeights: {
      light: 300,
      regular: 400,
      medium: 500,
      semiBold: 600,
      bold: 700,
      extraBold: 800,
    },
    fontSizes: {
      xs: "0.75rem",    // 12px
      sm: "0.875rem",   // 14px
      base: "1rem",     // 16px
      lg: "1.125rem",   // 18px
      xl: "1.25rem",    // 20px
      "2xl": "1.5rem",  // 24px
      "3xl": "1.875rem", // 30px
      "4xl": "2.25rem", // 36px
      "5xl": "3rem",    // 48px
      "6xl": "4rem",    // 64px
    },
    lineHeights: {
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.75,
    },
  },
  components: {
    buttons: {
      borderRadius: 8,
      padding: {
        small: "8px 16px",
        medium: "12px 24px",
        large: "16px 32px",
      },
      variants: {
        primary: {
          backgroundColor: "#000000",
          color: "#ffffff",
          hover: {
            backgroundColor: "#333333",
          },
          active: {
            backgroundColor: "#111111",
          },
          disabled: {
            backgroundColor: "#e9ecef",
            color: "#6c757d",
          },
        },
        secondary: {
          backgroundColor: "#6c757d",
          color: "#ffffff",
          hover: {
            backgroundColor: "#5a6268",
          },
          active: {
            backgroundColor: "#545b62",
          },
          disabled: {
            backgroundColor: "#e9ecef",
            color: "#6c757d",
          },
        },
        tertiary: {
          backgroundColor: "transparent",
          color: "#000000",
          borderColor: "#000000",
          borderWidth: "1px",
          hover: {
            backgroundColor: "#f8f9fa",
          },
          active: {
            backgroundColor: "#e9ecef",
          },
          disabled: {
            backgroundColor: "transparent",
            color: "#6c757d",
            borderColor: "#dee2e6",
          },
        },
        ghost: {
          backgroundColor: "transparent",
          color: "#000000",
          hover: {
            backgroundColor: "#f8f9fa",
          },
          active: {
            backgroundColor: "#e9ecef",
          },
          disabled: {
            backgroundColor: "transparent",
            color: "#6c757d",
          },
        },
        outline: {
          backgroundColor: "transparent",
          color: "#000000",
          borderColor: "#dee2e6",
          borderWidth: "1px",
          hover: {
            backgroundColor: "#f8f9fa",
            borderColor: "#adb5bd",
          },
          active: {
            backgroundColor: "#e9ecef",
            borderColor: "#6c757d",
          },
          disabled: {
            backgroundColor: "transparent",
            color: "#6c757d",
            borderColor: "#dee2e6",
          },
        },
      },
    },
    cards: {
      borderRadius: 12,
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
    base: 4, // 4px base unit
    scale: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 72, 80, 96],
  },
  breakpoints: {
    xs: 0,
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    "2xl": 1536,
  },
};

/**
 * Converts brand theme config to MUI ThemeOptions
 */
export function createMuiThemeOptions(brandConfig: BrandThemeConfig): ThemeOptions {
  const { palette, typography, components, spacing } = brandConfig;

  return {
    palette: {
      mode: 'light',
      primary: {
        main: palette.primary.main,
        light: palette.primary.light,
        dark: palette.primary.dark,
        contrastText: palette.primary.contrastText || "#ffffff",
      },
      secondary: {
        main: palette.secondary.main,
        light: palette.secondary.light,
        dark: palette.secondary.dark,
        contrastText: palette.secondary.contrastText || "#ffffff",
      },
      ...(palette.accent && {
        accent: {
          main: palette.accent.main,
          light: palette.accent.light,
          dark: palette.accent.dark,
          contrastText: palette.accent.contrastText || "#ffffff",
        },
      }),
      background: {
        default: palette.background.default,
        paper: palette.background.paper,
        primary: palette.background.primary,
        secondary: palette.background.secondary,
        ...(palette.background.tertiary && { tertiary: palette.background.tertiary }),
      },
      text: {
        primary: palette.text.primary,
        secondary: palette.text.secondary,
        disabled: palette.text.disabled || palette.grey[400] || "#adb5bd",
      },
      error: {
        main: palette.error.main,
        light: palette.error.light,
        dark: palette.error.dark,
      },
      warning: palette.warning,
      success: palette.success,
      grey: palette.grey,
      divider: palette.grey[300] || "#ced4da",
    },
    typography: {
      fontFamily: typography.fontFamily.primary,
      fontWeightLight: typography.fontWeights.light,
      fontWeightRegular: typography.fontWeights.regular,
      fontWeightMedium: typography.fontWeights.medium,
      fontWeightBold: typography.fontWeights.bold,
      // Standard MUI variants
      h1: {
        fontSize: typography.fontSizes["5xl"],
        fontWeight: typography.fontWeights.bold,
        lineHeight: typography.lineHeights.tight,
        color: palette.text.primary,
      },
      h2: {
        fontSize: typography.fontSizes["4xl"],
        fontWeight: typography.fontWeights.bold,
        lineHeight: typography.lineHeights.tight,
        color: palette.text.primary,
      },
      h3: {
        fontSize: typography.fontSizes["3xl"],
        fontWeight: typography.fontWeights.semiBold,
        lineHeight: typography.lineHeights.tight,
        color: palette.text.primary,
      },
      h4: {
        fontSize: typography.fontSizes["2xl"],
        fontWeight: typography.fontWeights.semiBold,
        lineHeight: typography.lineHeights.normal,
        color: palette.text.primary,
      },
      h5: {
        fontSize: typography.fontSizes.xl,
        fontWeight: typography.fontWeights.semiBold,
        lineHeight: typography.lineHeights.normal,
        color: palette.text.primary,
      },
      h6: {
        fontSize: typography.fontSizes.lg,
        fontWeight: typography.fontWeights.semiBold,
        lineHeight: typography.lineHeights.normal,
        color: palette.text.primary,
      },
      body1: {
        fontSize: typography.fontSizes.base,
        fontWeight: typography.fontWeights.regular,
        lineHeight: typography.lineHeights.normal,
        color: palette.text.primary,
      },
      body2: {
        fontSize: typography.fontSizes.sm,
        fontWeight: typography.fontWeights.regular,
        lineHeight: typography.lineHeights.normal,
        color: palette.text.secondary,
      },
      subtitle1: {
        fontSize: typography.fontSizes.lg,
        fontWeight: typography.fontWeights.medium,
        lineHeight: typography.lineHeights.normal,
        color: palette.text.primary,
      },
      subtitle2: {
        fontSize: typography.fontSizes.base,
        fontWeight: typography.fontWeights.medium,
        lineHeight: typography.lineHeights.normal,
        color: palette.text.secondary,
      },
      caption: {
        fontSize: typography.fontSizes.sm,
        fontWeight: typography.fontWeights.regular,
        lineHeight: typography.lineHeights.normal,
        color: palette.text.secondary,
      },
      overline: {
        fontSize: typography.fontSizes.xs,
        fontWeight: typography.fontWeights.medium,
        lineHeight: typography.lineHeights.normal,
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        color: palette.text.secondary,
      },
      // Custom variants
      hero: {
        fontSize: typography.fontSizes["6xl"],
        fontWeight: typography.fontWeights.extraBold || typography.fontWeights.bold,
        lineHeight: typography.lineHeights.tight,
        color: palette.text.primary,
      },
      lead: {
        fontSize: typography.fontSizes.xl,
        fontWeight: typography.fontWeights.regular,
        lineHeight: typography.lineHeights.relaxed,
        color: palette.text.primary,
      },
      small: {
        fontSize: typography.fontSizes.xs,
        fontWeight: typography.fontWeights.regular,
        lineHeight: typography.lineHeights.normal,
        color: palette.text.secondary,
      },
      button: {
        fontSize: typography.fontSizes.base,
        fontWeight: typography.fontWeights.semiBold,
        textTransform: 'none',
        letterSpacing: '0.02em',
      },
    },
    spacing: spacing.base,
    breakpoints: {
      values: brandConfig.breakpoints || masterThemeConfig.breakpoints!,
    },
    shape: {
      borderRadius: components.buttons.borderRadius,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          "*": {
            boxSizing: "border-box",
          },
          html: {
            WebkitFontSmoothing: "auto",
            fontSize: "16px",
          },
          body: {
            margin: 0,
            fontFamily: typography.fontFamily.primary,
            WebkitFontSmoothing: "antialiased",
            MozOsxFontSmoothing: "grayscale",
            backgroundColor: palette.background.default,
            color: palette.text.primary,
          },
          a: {
            textDecoration: "none",
            color: palette.primary.main,
            "&:hover": {
              textDecoration: "underline",
            },
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: components.buttons.borderRadius,
            textTransform: 'none',
            fontWeight: typography.fontWeights.semiBold,
            fontSize: typography.fontSizes.base,
            transition: 'all 0.2s ease-in-out',
          },
          sizeSmall: {
            padding: components.buttons.padding.small,
            fontSize: typography.fontSizes.sm,
          },
          sizeMedium: {
            padding: components.buttons.padding.medium,
          },
          sizeLarge: {
            padding: components.buttons.padding.large,
            fontSize: typography.fontSizes.lg,
          },
        },
        variants: [
          {
            props: { variant: 'primary' },
            style: {
              backgroundColor: components.buttons.variants.primary.backgroundColor,
              color: components.buttons.variants.primary.color,
              border: 'none',
              "&:hover": {
                backgroundColor: components.buttons.variants.primary.hover.backgroundColor,
                color: components.buttons.variants.primary.hover.color || components.buttons.variants.primary.color,
              },
              "&:active": {
                backgroundColor: components.buttons.variants.primary.active.backgroundColor,
                color: components.buttons.variants.primary.active.color || components.buttons.variants.primary.color,
              },
              "&:disabled": {
                backgroundColor: components.buttons.variants.primary.disabled.backgroundColor,
                color: components.buttons.variants.primary.disabled.color,
              },
            },
          },
          {
            props: { variant: 'secondary' },
            style: {
              backgroundColor: components.buttons.variants.secondary.backgroundColor,
              color: components.buttons.variants.secondary.color,
              border: 'none',
              "&:hover": {
                backgroundColor: components.buttons.variants.secondary.hover.backgroundColor,
                color: components.buttons.variants.secondary.hover.color || components.buttons.variants.secondary.color,
              },
              "&:active": {
                backgroundColor: components.buttons.variants.secondary.active.backgroundColor,
                color: components.buttons.variants.secondary.active.color || components.buttons.variants.secondary.color,
              },
              "&:disabled": {
                backgroundColor: components.buttons.variants.secondary.disabled.backgroundColor,
                color: components.buttons.variants.secondary.disabled.color,
              },
            },
          },
          ...(components.buttons.variants.tertiary ? [{
            props: { variant: 'tertiary' as any },
            style: {
              backgroundColor: components.buttons.variants.tertiary.backgroundColor,
              color: components.buttons.variants.tertiary.color,
              border: components.buttons.variants.tertiary.borderWidth 
                ? `${components.buttons.variants.tertiary.borderWidth} solid ${components.buttons.variants.tertiary.borderColor}`
                : 'none',
              "&:hover": {
                backgroundColor: components.buttons.variants.tertiary.hover.backgroundColor,
                color: components.buttons.variants.tertiary.hover.color || components.buttons.variants.tertiary.color,
                borderColor: components.buttons.variants.tertiary.hover.borderColor || components.buttons.variants.tertiary.borderColor,
              },
              "&:active": {
                backgroundColor: components.buttons.variants.tertiary.active.backgroundColor,
                color: components.buttons.variants.tertiary.active.color || components.buttons.variants.tertiary.color,
                borderColor: components.buttons.variants.tertiary.active.borderColor || components.buttons.variants.tertiary.borderColor,
              },
              "&:disabled": {
                backgroundColor: components.buttons.variants.tertiary.disabled.backgroundColor,
                color: components.buttons.variants.tertiary.disabled.color,
                borderColor: components.buttons.variants.tertiary.disabled.borderColor || components.buttons.variants.tertiary.borderColor,
              },
            },
          }] : []),
          ...(components.buttons.variants.ghost ? [{
            props: { variant: 'ghost' as any },
            style: {
              backgroundColor: components.buttons.variants.ghost.backgroundColor,
              color: components.buttons.variants.ghost.color,
              border: 'none',
              "&:hover": {
                backgroundColor: components.buttons.variants.ghost.hover.backgroundColor,
                color: components.buttons.variants.ghost.hover.color || components.buttons.variants.ghost.color,
              },
              "&:active": {
                backgroundColor: components.buttons.variants.ghost.active.backgroundColor,
                color: components.buttons.variants.ghost.active.color || components.buttons.variants.ghost.color,
              },
              "&:disabled": {
                backgroundColor: components.buttons.variants.ghost.disabled.backgroundColor,
                color: components.buttons.variants.ghost.disabled.color,
              },
            },
          }] : []),
          ...(components.buttons.variants.outline ? [{
            props: { variant: 'outline' as any },
            style: {
              backgroundColor: components.buttons.variants.outline.backgroundColor,
              color: components.buttons.variants.outline.color,
              border: components.buttons.variants.outline.borderWidth 
                ? `${components.buttons.variants.outline.borderWidth} solid ${components.buttons.variants.outline.borderColor}`
                : `1px solid ${components.buttons.variants.outline.borderColor || palette.grey[300]}`,
              "&:hover": {
                backgroundColor: components.buttons.variants.outline.hover.backgroundColor,
                color: components.buttons.variants.outline.hover.color || components.buttons.variants.outline.color,
                borderColor: components.buttons.variants.outline.hover.borderColor || components.buttons.variants.outline.borderColor,
              },
              "&:active": {
                backgroundColor: components.buttons.variants.outline.active.backgroundColor,
                color: components.buttons.variants.outline.active.color || components.buttons.variants.outline.color,
                borderColor: components.buttons.variants.outline.active.borderColor || components.buttons.variants.outline.borderColor,
              },
              "&:disabled": {
                backgroundColor: components.buttons.variants.outline.disabled.backgroundColor,
                color: components.buttons.variants.outline.disabled.color,
                borderColor: components.buttons.variants.outline.disabled.borderColor || components.buttons.variants.outline.borderColor,
              },
            },
          }] : []),
        ],
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: components.cards.borderRadius,
            boxShadow: components.cards.shadow,
            padding: components.cards.padding,
            backgroundColor: palette.background.paper,
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: components.inputs.borderRadius,
              '& fieldset': {
                borderWidth: components.inputs.borderWidth,
                borderColor: palette.grey[300],
              },
              '&:hover fieldset': {
                borderColor: palette.grey[400],
              },
              '&.Mui-focused fieldset': {
                borderColor: palette.primary.main,
                borderWidth: '2px',
              },
            },
            '& .MuiOutlinedInput-input': {
              padding: components.inputs.padding,
            },
          },
        },
      },
    },
  };
}
