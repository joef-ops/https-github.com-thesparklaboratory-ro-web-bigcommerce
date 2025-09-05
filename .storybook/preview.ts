import type { Preview } from '@storybook/react-vite';
import React from 'react';
import { ThemeProvider, BrandName } from '../src/theme';

// Map environment theme names to BrandName enum
const getThemeFromEnv = (): BrandName => {
  const envTheme = import.meta.env.STORYBOOK_THEME;
  
  switch (envTheme) {
    case 'rustoleum-home':
      return BrandName.RUSTOLEUM_HOME;
    case 'rust-oleum':
      return BrandName.RUSTOLEUM;
    case 'wipenew':
      return BrandName.WIPENEW;
    case 'rust-o':
      return BrandName.RUST_O;
    default:
      console.log(`Using default theme. Available themes: rustoleum-home, rust-oleum, wipenew, rust-o. Current: ${envTheme}`);
      return BrandName.RUSTOLEUM_HOME;
  }
};

const selectedTheme = getThemeFromEnv();

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    },
    
    // Add theme info to Storybook toolbar
    docs: {
      subtitle: `Theme: ${selectedTheme}`,
    }
  },

  decorators: [
    (Story) => 
      React.createElement(ThemeProvider, { initialBrand: selectedTheme },
        React.createElement('div', { 
          style: { 
            padding: '1rem',
            minHeight: '100vh',
          } 
        },
          React.createElement('div', {
            style: {
              position: 'fixed',
              top: '10px',
              right: '10px',
              background: 'rgba(0,0,0,0.8)',
              color: 'white',
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '12px',
              zIndex: 1000,
            }
          }, `Theme: ${selectedTheme}`),
          React.createElement(Story)
        )
      ),
  ],
};

export default preview;