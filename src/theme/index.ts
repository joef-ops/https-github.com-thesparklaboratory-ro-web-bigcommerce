// Main theme system exports
export { ThemeProvider, useTheme, useBrandTheme, useBrandSwitcher } from './ThemeProvider';
export { masterThemeConfig, createMuiThemeOptions } from './masterTheme';
export { brandThemes, getBrandTheme, getAllBrandNames } from './brands';

// Types
export type {
  BrandThemeConfig,
  BrandPalette,
  BrandTypography,
  BrandComponentConfig,
  ButtonVariantConfig,
  BrandSpacing,
  BrandBreakpoints,
  ButtonVariant,
  ButtonSize,
} from './types';

export { BrandName } from './types';

// Individual brand themes (for direct import if needed)
export { rustoleumHomeTheme } from './brands/rustoleumHome';
export { rustOleumTheme } from './brands/rustOleum';
export { wipeNewTheme } from './brands/wipeNew';
export { rustOTheme } from './brands/rustO';

// Utility functions for theme usage
export const getSpacing = (multiplier: number, config: BrandThemeConfig): string => {
  return `${config.spacing.base * multiplier}px`;
};

export const getBreakpoint = (size: keyof BrandThemeConfig['breakpoints'], config: BrandThemeConfig): string => {
  return `${config.breakpoints?.[size] || 0}px`;
};

export const createResponsiveValue = <T>(
  values: Partial<Record<keyof BrandThemeConfig['breakpoints'], T>>,
  config: BrandThemeConfig
): Record<string, T> => {
  const result: Record<string, T> = {};
  
  Object.entries(values).forEach(([breakpoint, value]) => {
    const bp = breakpoint as keyof BrandThemeConfig['breakpoints'];
    const minWidth = config.breakpoints?.[bp] || 0;
    
    if (minWidth === 0) {
      // Base styles (mobile-first)
      Object.assign(result, value);
    } else {
      // Media query styles
      result[`@media (min-width: ${minWidth}px)`] = value;
    }
  });
  
  return result;
};
