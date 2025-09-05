// Brand Theme Configuration Types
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
  base: number;
  scale: number[];
}

export interface BrandBreakpoints {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  '2xl'?: number;
}

// Component variant types
export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'outline';
export type ButtonSize = 'small' | 'medium' | 'large';
