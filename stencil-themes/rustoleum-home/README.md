# Rustoleum Home - BigCommerce Stencil Theme

A modern, headless React-powered theme for BigCommerce built with Stencil CLI.

## Features

- **Headless React Architecture**: Modern React components with server-side rendering fallbacks
- **Responsive Design**: Mobile-first approach with optimized layouts
- **Performance Optimized**: Lazy loading, code splitting, and optimized assets
- **Accessibility**: WCAG 2.1 AA compliant
- **SEO Ready**: Structured data, meta tags, and crawlable fallbacks
- **Customizable**: Theme settings and easy brand customization

## Quick Start

### Prerequisites

- Node.js 18+ 
- Yarn package manager
- BigCommerce store with API access

### Installation

1. **Install Stencil CLI globally:**
   ```bash
   yarn global add @bigcommerce/stencil-cli
   ```

2. **Install dependencies:**
   ```bash
   yarn install
   ```

3. **Initialize Stencil:**
   ```bash
   yarn run init
   ```
   This will prompt you for your BigCommerce store URL and API token.

4. **Start development server:**
   ```bash
   yarn start
   ```

## Available Scripts

- `yarn start` - Start the Stencil development server
- `yarn build` - Bundle the theme for production
- `yarn push` - Push theme to BigCommerce store
- `yarn pull` - Pull theme from BigCommerce store
- `yarn release` - Create a theme release

## Project Structure

```
stencil-themes/rustoleum-home/
├── assets/
│   ├── js/
│   │   ├── components/     # React components
│   │   └── theme.js        # Main theme entry point
│   ├── scss/              # Sass stylesheets
│   └── icons/             # SVG icons
├── templates/
│   ├── layout/            # Base layouts
│   ├── pages/             # Page templates
│   └── components/        # Handlebars components
├── lang/                  # Language files
├── meta/                  # Theme metadata
├── config.json           # Theme configuration
└── package.json          # Dependencies and scripts
```

## Development Workflow

### Adding Your Store Token

1. Get your BigCommerce API token from your store admin
2. Run `yarn run init` and follow the prompts
3. Your store configuration will be saved to `.stencil`

### Making Changes

1. **Templates**: Edit Handlebars templates in `templates/`
2. **React Components**: Edit JSX components in `assets/js/components/`
3. **Styles**: Edit SCSS files in `assets/scss/`
4. **Configuration**: Update theme settings in `config.json`

### Testing Changes

```bash
# Start development server
yarn start

# Bundle and test production build
yarn build

# Push to your store for testing
yarn push
```

## Theme Configuration

The theme can be customized through `config.json`:

- **Colors**: Brand colors and theme variations
- **Typography**: Font families and sizes
- **Layout**: Homepage sections and product display options
- **Features**: Enable/disable theme features

## React Integration

This theme uses a hybrid approach:

1. **Server-side**: Handlebars templates provide SEO-friendly HTML
2. **Client-side**: React components enhance the user experience
3. **Data Flow**: BigCommerce data is passed to React via `window.BCData`

### Adding New React Components

1. Create component in `assets/js/components/`
2. Import and use in the main App component
3. Add corresponding styles in `assets/scss/`

## Deployment

### To BigCommerce Store

```bash
# Push to store (for testing)
yarn push

# Create marketplace-ready release
yarn release
```

### Theme Marketplace

For marketplace submission, ensure:

- All theme requirements are met
- Screenshots and documentation are complete
- Theme has been thoroughly tested

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

ISC - Internal use for Rustoleum projects

## Support

For technical support or questions about this theme, contact the development team.
