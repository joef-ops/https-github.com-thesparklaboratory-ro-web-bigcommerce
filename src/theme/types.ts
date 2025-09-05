// Remove the problematic imports and fix module augmentation
import "@mui/material/Button";
import "@mui/material/Typography";

// Brand Theme Configuration
export interface BrandThemeConfig {
  name: string;
  palette: BrandPalette;
  typography: BrandTypography;
  components: BrandComponentConfig;
  spacing: BrandSpacing;
  breakpoints?: BrandBreakpoints;
}

export interface BrandPalette {
  primary: {
    main: string;
    light?: string;
    dark?: string;
    contrastText?: string;
  };
  secondary: {
    main: string;
    light?: string;
    dark?: string;
    contrastText?: string;
  };
  accent?: {
    main: string;
    light?: string;
    dark?: string;
    contrastText?: string;
  };
  background: {
    default: string;
    paper: string;
    primary: string;
    secondary: string;
    tertiary?: string;
  };
  text: {
    primary: string;
    secondary: string;
    disabled?: string;
    hint?: string;
  };
  error: {
    main: string;
    light?: string;
    dark?: string;
  };
  warning?: {
    main: string;
    light?: string;
    dark?: string;
  };
  success?: {
    main: string;
    light?: string;
    dark?: string;
  };
  grey: {
    50?: string;
    100?: string;
    200?: string;
    300?: string;
    400?: string;
    500?: string;
    600?: string;
    700?: string;
    800?: string;
    900?: string;
  };
}

export interface BrandTypography {
  fontFamily: {
    primary: string;
    secondary?: string;
    monospace?: string;
  };
  fontWeights: {
    light: number;
    regular: number;
    medium: number;
    semiBold: number;
    bold: number;
    extraBold?: number;
  };
  fontSizes: {
    xs: string;
    sm: string;
    base: string;
    lg: string;
    xl: string;
    '2xl': string;
    '3xl': string;
    '4xl': string;
    '5xl': string;
    '6xl': string;
  };
  lineHeights: {
    tight: number;
    normal: number;
    relaxed: number;
  };
}

export interface BrandComponentConfig {
  buttons: {
    borderRadius: number;
    padding: {
      small: string;
      medium: string;
      large: string;
    };
    variants: {
      primary: ButtonVariantConfig;
      secondary: ButtonVariantConfig;
      tertiary?: ButtonVariantConfig;
      ghost?: ButtonVariantConfig;
      outline?: ButtonVariantConfig;
    };
  };
  cards: {
    borderRadius: number;
    shadow: string;
    padding: string;
  };
  inputs: {
    borderRadius: number;
    borderWidth: string;
    padding: string;
  };
}

export interface ButtonVariantConfig {
  backgroundColor: string;
  color: string;
  borderColor?: string;
  borderWidth?: string;
  hover: {
    backgroundColor: string;
    color?: string;
    borderColor?: string;
  };
  active: {
    backgroundColor: string;
    color?: string;
    borderColor?: string;
  };
  disabled: {
    backgroundColor: string;
    color: string;
    borderColor?: string;
  };
}

export interface BrandSpacing {
  base: number; // Base spacing unit (e.g., 4px, 8px)
  scale: number[]; // Spacing scale multipliers [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 56, 64]
}

export interface BrandBreakpoints {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  '2xl'?: number;
}

// Brand identifiers
export enum BrandName {
  RUSTOLEUM_HOME = 'rustoleum-home',
  RUSTOLEUM = 'rust-oleum',
  WIPENEW = 'wipenew',
  RUST_O = 'rust-o',
}

// Component variant types
export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'outline';
export type ButtonSize = 'small' | 'medium' | 'large';

// MUI Theme Module Augmentation
declare module "@mui/material/Button" {
  interface ButtonPropsVariantOverrides {
    primary: true;
    secondary: true;
    tertiary: true;
    ghost: true;
    outline: true;
  }
  
  interface ButtonPropsSizeOverrides {
    small: true;
    medium: true;
    large: true;
  }
}

declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    h1: true;
    h2: true;
    h3: true;
    h4: true;
    h5: true;
    h6: true;
    body1: true;
    body2: true;
    subtitle1: true;
    subtitle2: true;
    caption: true;
    overline: true;
    // Custom variants
    hero: true;
    lead: true;
    small: true;
  }
}

declare module "@mui/material/styles" {
  interface Palette {
    accent?: PaletteColor;
    tertiary?: PaletteColor;
  }

  interface PaletteOptions {
    accent?: PaletteColorOptions;
    tertiary?: PaletteColorOptions;
  }

  interface TypeBackground {
    primary: string;
    secondary: string;
    tertiary?: string;
  }
}
