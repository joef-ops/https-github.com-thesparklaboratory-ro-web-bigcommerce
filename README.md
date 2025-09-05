# Rustoleum Design System

A comprehensive, theme-driven design system monorepo for all Rustoleum brand websites and BigCommerce stores.

## 🎨 Supported Themes

- **Rustoleum Home** - Clean, modern aesthetic for home improvement products
- **Rust-Oleum** - Professional-grade navy blue and orange for industrial coatings  
- **WipeNew** - Racing-inspired red and black for automotive products
- **Rust-O** - Bold orange and charcoal for industrial rust removal products

## 🚀 Quick Start

```bash
# Install dependencies
yarn install

# Start development server
yarn dev

# Launch Storybook component library
yarn storybook

# Build all packages
yarn build:packages
```

## 📦 Package Structure

```
packages/
├── shared/
│   └── components/          # Reusable React components
└── themes/
    ├── rustoleum-home/      # @rustoleum/theme-rustoleum-home
    ├── rust-oleum/          # @rustoleum/theme-rust-oleum  
    ├── wipe-new/            # @rustoleum/theme-wipe-new
    └── rust-o/              # @rustoleum/theme-rust-o
```

## 🔧 Usage in BigCommerce/External Projects

### Install Theme Package

```bash
# Install specific theme
yarn add @rustoleum/theme-rustoleum-home
yarn add @rustoleum/components

# Or install multiple themes
yarn add @rustoleum/theme-rust-oleum @rustoleum/theme-wipe-new
```

### Basic Implementation

```tsx
import { createRustoleumHomeTheme } from '@rustoleum/theme-rustoleum-home';
import { Button } from '@rustoleum/components';
import { ThemeProvider } from '@mui/material/styles';

const theme = createRustoleumHomeTheme();

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Button variant="primary" size="large">
        Shop Now
      </Button>
    </ThemeProvider>
  );
}
```

### Multi-Theme Setup

```tsx
import { createRustoleumHomeTheme } from '@rustoleum/theme-rustoleum-home';
import { createWipeNewTheme } from '@rustoleum/theme-wipe-new';

const themes = {
  'rustoleum-home': createRustoleumHomeTheme(),
  'wipe-new': createWipeNewTheme(),
};

// Dynamic theme switching
const currentTheme = themes[brandName] || themes['rustoleum-home'];
```

## 🎯 Component Variants

### Button Component

All themes support consistent button variants:

- `primary` - Main call-to-action buttons
- `secondary` - Secondary actions  
- `tertiary` - Outlined alternative actions
- `ghost` - Transparent background buttons
- `outline` - Bordered buttons

Sizes: `small` | `medium` | `large`

## 🛠 Development

### Adding New Components

1. Create component in `packages/shared/components/src/`
2. Export from `packages/shared/components/src/index.ts`
3. Add Storybook stories
4. Update theme configurations if needed

### Adding New Themes

1. Create new theme package in `packages/themes/`
2. Implement theme configuration
3. Add to Storybook theme selector
4. Update documentation

### Theme Configuration

Each theme package exports:

```tsx
// Theme configuration object
export const themeConfig: BrandThemeConfig;

// MUI theme factory function
export function createTheme(): Theme;
```

## 📖 Storybook

Interactive component documentation with live theme switching:

```bash
yarn storybook
```

- Browse all components and variants
- Switch between brand themes in real-time
- View component props and usage examples
- Test responsive behavior

## 🏗 Build & Deploy

```bash
# Build all packages for distribution
yarn build:packages

# Clean build artifacts
yarn clean

# Type checking
yarn typecheck

# Linting
yarn lint
```

## 🔗 Integration Examples

### Stencil Theme (BigCommerce)

```html
<!-- In theme template -->
<script src="https://unpkg.com/@rustoleum/theme-rustoleum-home@latest/dist/index.js"></script>
<link href="https://unpkg.com/@rustoleum/theme-rustoleum-home@latest/dist/index.css" rel="stylesheet">
```

### React Applications

```tsx
import { Button, Card, Input } from '@rustoleum/components';
import { createRustoleumHomeTheme } from '@rustoleum/theme-rustoleum-home';
```

### Vanilla JavaScript

```js
import { rustoleumHomeConfig } from '@rustoleum/theme-rustoleum-home';

// Use theme configuration for CSS-in-JS or custom styling
const primaryColor = rustoleumHomeConfig.palette.primary.main;
```

## 🎨 Design Tokens

Each theme provides consistent design tokens:

- **Colors**: Primary, secondary, accent palettes with light/dark variants
- **Typography**: Font families, weights, and scales
- **Spacing**: Consistent spacing system based on 8px grid
- **Breakpoints**: Responsive design breakpoints
- **Component Styles**: Button variants, border radius, shadows

## 📋 Requirements

- Node.js 18+
- Yarn 3+
- React 19+
- MUI 7+

## 🤝 Contributing

1. Create feature branch from `development`
2. Make changes following existing patterns
3. Add/update Storybook stories
4. Test across all theme variants
5. Submit PR with clear description

---

Built with ❤️ for the Rustoleum family of brands