import React, { createContext, useContext } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

export const ThemeProvider = ({ children, theme }) => {
    const themeConfig = {
        colors: {
            primary: '#E31E24',
            secondary: '#333333',
            accent: '#F5F5F5',
            white: '#FFFFFF',
            black: '#000000',
            gray: {
                light: '#F8F8F8',
                medium: '#CCCCCC',
                dark: '#666666'
            }
        },
        fonts: {
            primary: "'Helvetica Neue', Arial, sans-serif",
            secondary: "'Georgia', serif"
        },
        breakpoints: {
            mobile: '768px',
            tablet: '1024px',
            desktop: '1200px'
        },
        spacing: {
            xs: '4px',
            sm: '8px',
            md: '16px',
            lg: '24px',
            xl: '32px',
            xxl: '48px'
        },
        // Merge with BigCommerce theme settings
        ...theme
    };

    return (
        <ThemeContext.Provider value={themeConfig}>
            {children}
        </ThemeContext.Provider>
    );
};
