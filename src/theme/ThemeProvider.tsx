import React, { createContext, useContext, useMemo } from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { createTheme } from '@mui/material/styles';
import type { BrandThemeConfig } from './types';
import { BrandName } from './types';
import { getBrandTheme } from './brands';
import { createMuiThemeOptions } from './masterTheme';

interface ThemeContextValue {
  currentBrand: BrandName;
  brandConfig: BrandThemeConfig;
  switchBrand: (brandName: BrandName) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
  initialBrand?: BrandName;
  onBrandChange?: (brandName: BrandName) => void;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  initialBrand = BrandName.RUSTOLEUM_HOME,
  onBrandChange,
}) => {
  const [currentBrand, setCurrentBrand] = React.useState<BrandName>(initialBrand);
  
  const brandConfig = useMemo(() => getBrandTheme(currentBrand), [currentBrand]);
  
  const muiTheme = useMemo(() => {
    const themeOptions = createMuiThemeOptions(brandConfig);
    return createTheme(themeOptions);
  }, [brandConfig]);
  
  const switchBrand = React.useCallback((brandName: BrandName) => {
    setCurrentBrand(brandName);
    onBrandChange?.(brandName);
  }, [onBrandChange]);
  
  const contextValue = useMemo(() => ({
    currentBrand,
    brandConfig,
    switchBrand,
  }), [currentBrand, brandConfig, switchBrand]);
  
  return (
    <ThemeContext.Provider value={contextValue}>
      <MuiThemeProvider theme={muiTheme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const useBrandTheme = () => {
  const { brandConfig } = useTheme();
  return brandConfig;
};

export const useBrandSwitcher = () => {
  const { currentBrand, switchBrand } = useTheme();
  return { currentBrand, switchBrand };
};
