# Theme Development Guide

This guide explains how to develop components for multiple brand themes using separate Storybook instances.

## Overview

The project supports 4 brand themes:
- **Rustoleum Home** (`rustoleum-home`) - Port 6006
- **Rust-Oleum** (`rust-oleum`) - Port 6007  
- **Wipe New** (`wipenew`) - Port 6008
- **Rust-O** (`rust-o`) - Port 6009

Each theme can run in its own Storybook instance, allowing you to develop and compare components across all brands simultaneously.

## Quick Start

### Option 1: Run All Themes at Once
```bash
# Launch all 4 Storybook instances simultaneously
yarn storybook:all

# Or use the convenience script
./scripts/storybook-all.sh
```

This will open:
- 🏠 **Rustoleum Home**: http://localhost:6006
- 🔧 **Rust-Oleum**: http://localhost:6007
- 🧽 **Wipe New**: http://localhost:6008
- ⚡ **Rust-O**: http://localhost:6009

### Option 2: Run Individual Themes
```bash
# Run specific theme instances
yarn storybook:rustoleum-home  # Port 6006
yarn storybook:rust-oleum      # Port 6007
yarn storybook:wipenew         # Port 6008
yarn storybook:rust-o          # Port 6009

# Or use the convenience script
./scripts/storybook-single.sh rustoleum-home
./scripts/storybook-single.sh rust-oleum
./scripts/storybook-single.sh wipenew
./scripts/storybook-single.sh rust-o
```

## Development Workflow

### 1. Component Development
When developing components (like buttons), you can:

1. **Start all theme instances** to see live updates across all brands
2. **Edit your component** in `/src/components/common/button/Button.tsx`
3. **Update stories** in `/src/components/common/button/Button.stories.tsx`
4. **See real-time changes** in all 4 browser tabs

### 2. Theme-Specific Styling
Each theme has its own configuration in `/src/theme/brands/`:
- `rustoleumHome.ts` - Rustoleum Home theme config
- `rustOleum.ts` - Rust-Oleum theme config  
- `wipeNew.ts` - Wipe New theme config
- `rustO.ts` - Rust-O theme config

### 3. Visual Comparison
With all instances running, you can:
- Open 4 browser tabs (one for each port)
- Navigate to the same component story in each tab
- Compare how the component looks across all themes
- Make adjustments and see live updates

## Theme Indicator

Each Storybook instance shows a theme indicator in the top-right corner, so you always know which theme you're viewing.

## Building for Production

Build Storybooks for all themes:
```bash
yarn build-storybook:rustoleum-home  # Output: storybook-static-rustoleum-home/
yarn build-storybook:rust-oleum      # Output: storybook-static-rust-oleum/
yarn build-storybook:wipenew         # Output: storybook-static-wipenew/
yarn build-storybook:rust-o          # Output: storybook-static-rust-o/
```

## Troubleshooting

### Port Conflicts
If you encounter port conflicts, the ports are defined in `package.json` scripts. You can modify them if needed:
- Rustoleum Home: 6006 (default)
- Rust-Oleum: 6007
- Wipe New: 6008  
- Rust-O: 6009

### Theme Not Loading
If a theme isn't loading correctly:
1. Check the theme name matches exactly in the environment variable
2. Verify the theme is properly exported from `/src/theme/brands/index.ts`
3. Check browser console for any errors

### "process is not defined" Error
This error has been fixed by updating the Storybook configuration to use Vite's `import.meta.env` instead of Node's `process.env`. The fix includes:
- Updated `.storybook/vite.config.ts` to define environment variables for the browser
- Updated `.storybook/preview.ts` to use `import.meta.env.STORYBOOK_THEME`
- Added TypeScript definitions in `.storybook/vite-env.d.ts`

### Performance
Running all 4 instances simultaneously is resource-intensive. If your machine struggles:
1. Run only the themes you're actively developing
2. Use the single theme scripts instead of `storybook:all`
3. Close unused browser tabs

## Available Scripts

| Script | Description | Port |
|--------|-------------|------|
| `yarn storybook:rustoleum-home` | Rustoleum Home theme | 6006 |
| `yarn storybook:rust-oleum` | Rust-Oleum theme | 6007 |
| `yarn storybook:wipenew` | Wipe New theme | 6008 |
| `yarn storybook:rust-o` | Rust-O theme | 6009 |
| `yarn storybook:all` | All themes simultaneously | 6006-6009 |
| `./scripts/storybook-all.sh` | All themes (with nice output) | 6006-6009 |
| `./scripts/storybook-single.sh [theme]` | Single theme with script | Variable |

## Next Steps

1. **Install dependencies**: `yarn install`
2. **Start development**: `yarn storybook:all`
3. **Open browser tabs** for each port
4. **Start developing** your button components!

Happy theming! 🎨
