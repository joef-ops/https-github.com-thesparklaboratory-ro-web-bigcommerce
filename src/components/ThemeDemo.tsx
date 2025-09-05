import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
  Chip,
  Paper,
  Tabs,
  Tab,
  Divider,
  Grid,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
} from '@mui/material';
import { ExpandMore, CheckCircle, RadioButtonUnchecked, ToggleOn, ToggleOff } from '@mui/icons-material';
import { Button as CustomButton } from './common/button/Button';
import { 
  BrandName, 
  useTheme, 
  useBrandSwitcher, 
  getAllBrandNames 
} from '../theme';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`component-tabpanel-${index}`}
      aria-labelledby={`component-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

export const ThemeDemo: React.FC = React.memo(() => {
  const { brandConfig } = useTheme();
  const { currentBrand, switchBrand } = useBrandSwitcher();
  const [tabValue, setTabValue] = React.useState(0);
  
  const handleBrandChange = (event: any) => {
    switchBrand(event.target.value as BrandName);
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  // Global Components from ClickUp tickets
  const globalComponents = [
    {
      category: "Button Components",
      components: [
        "Main Button Component (Primary, Secondary, Ghost, Outline)",
        "Icon Button Component",
        "Carousel Navigation Button",
        "Toggle Switch Component",
        "Checkbox Component",
        "Radio Button Component"
      ],
      status: "In Progress"
    },
    {
      category: "Content Card Components",
      components: [
        "Blog Article Card (2:3)",
        "Pinterest Feed Card (2:3)",
        "Category Card Component",
        "Product Card Component",
        "Product Card Color Swatches",
        "Product Card Price Element",
        "Product Card Label Element"
      ],
      status: "Backlog"
    },
    {
      category: "Navigation Elements",
      components: [
        "Pill Selector",
        "Breadcrumbs",
        "Pagination",
        "Scroll Indicator",
        "Footer Navigation System",
        "Mobile Footer Navigation with Dropdown"
      ],
      status: "In Progress"
    },
    {
      category: "Icon System",
      components: [
        "Phosphor Icon Library Integration",
        "Global Icon Component",
        "Icon Button States"
      ],
      status: "Backlog"
    }
  ];

  const layoutSystem = [
    {
      category: "Typography System",
      components: [
        "Responsive Typography System",
        "Font Scale Implementation",
        "Typography Variants (Hero, Lead, Body, Small)",
        "Brand-Specific Typography"
      ],
      status: "In Progress"
    },
    {
      category: "Breakpoint System",
      components: [
        "Responsive Breakpoint System",
        "Mobile-First Breakpoints",
        "Container Breakpoints",
        "Grid Breakpoints"
      ],
      status: "To Do"
    },
    {
      category: "Grid & Layout",
      components: [
        "Responsive Grid System",
        "Responsive Container Component System",
        "Layout Components",
        "Spacing System"
      ],
      status: "To Do"
    }
  ];

  const colorSystem = [
    {
      category: "Color Palettes",
      components: [
        "Primary Color Palette System",
        "Secondary Color Palette System",
        "Semantic Color Palette System",
        "Brand-Specific Color Schemes"
      ],
      status: "Backlog"
    }
  ];

  return (
    <Box sx={{ p: 4, maxWidth: 1400, mx: 'auto' }}>
      <Stack spacing={4}>
        {/* Header */}
        <Box>
          <Typography variant="h1" gutterBottom>
            Live Theme Demo
          </Typography>
          <Typography variant="lead" color="text.secondary">
            Interactive demonstration of brand themes and component variations
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
            For complete component documentation and stories, visit <a href="http://localhost:6006" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>Storybook</a>
          </Typography>
        </Box>

        {/* Brand Selector */}
        <Paper sx={{ p: 3 }}>
          <FormControl fullWidth sx={{ maxWidth: 300 }}>
            <InputLabel id="brand-select-label">Select Brand</InputLabel>
            <Select
              labelId="brand-select-label"
              value={currentBrand}
              label="Select Brand"
              onChange={handleBrandChange}
            >
              {getAllBrandNames().map((brand) => (
                <MenuItem key={brand} value={brand}>
                  {brand === 'rust-oleum' ? 'Rust-Oleum' : 
                   brand === 'rust-o' ? 'Rust-O' :
                   brand.split('-').map(word => 
                     word.charAt(0).toUpperCase() + word.slice(1)
                   ).join(' ')}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Paper>

        {/* Current Brand Info */}
        <Card>
          <CardContent>
            <Typography variant="h3" gutterBottom>
              {brandConfig.name.split('-').map(word => 
                word.charAt(0).toUpperCase() + word.slice(1)
              ).join(' ')} Theme
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', md: 'row' } }}>
              <Box sx={{ flex: 1 }}>
                <Typography variant="h6" gutterBottom>Color Palette</Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap">
                  <Chip 
                    label="Primary" 
                    sx={{ 
                      backgroundColor: brandConfig.palette.primary.main,
                      color: brandConfig.palette.primary.contrastText 
                    }} 
                  />
                  <Chip 
                    label="Secondary" 
                    sx={{ 
                      backgroundColor: brandConfig.palette.secondary.main,
                      color: brandConfig.palette.secondary.contrastText 
                    }} 
                  />
                  {brandConfig.palette.accent && (
                    <Chip 
                      label="Accent" 
                      sx={{ 
                        backgroundColor: brandConfig.palette.accent.main,
                        color: brandConfig.palette.accent.contrastText 
                      }} 
                    />
                  )}
                </Stack>
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography variant="h6" gutterBottom>Typography</Typography>
                <Typography variant="body2">
                  Primary Font: {brandConfig.typography.fontFamily.primary}
                </Typography>
                <Typography variant="body2">
                  Border Radius: {brandConfig.components.buttons.borderRadius}px
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>

        {/* Component Library Navigation */}
        <Card>
          <CardContent>
            <Typography variant="h4" gutterBottom>
              Component Library
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              All components tracked in ClickUp project management
            </Typography>
            
            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
              <Tabs value={tabValue} onChange={handleTabChange} aria-label="component categories">
                <Tab label="Component Overview" />
                <Tab label="Typography Demo" />
                <Tab label="Button Demo" />
                <Tab label="Color Palette" />
              </Tabs>
            </Box>

            {/* Component Overview Tab */}
            <TabPanel value={tabValue} index={0}>
              <Typography variant="h5" gutterBottom>
                Component Library Overview
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Component library development tracked in ClickUp. View detailed documentation in Storybook.
              </Typography>
              
              <Grid container spacing={3}>
                {globalComponents.concat(layoutSystem, colorSystem).map((category, index) => (
                  <Grid item xs={12} md={6} key={index}>
                    <Card>
                      <CardContent>
                        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                          <Typography variant="h6">{category.category}</Typography>
                          <Chip 
                            label={category.status} 
                            color={category.status === 'In Progress' ? 'warning' : 
                                   category.status === 'To Do' ? 'info' : 'default'}
                            size="small"
                          />
                        </Stack>
                        <Typography variant="body2" sx={{ mb: 2 }}>
                          {category.components.length} components
                        </Typography>
                        <Button
                          size="small"
                          variant="outlined"
                          href="http://localhost:6006"
                          target="_blank"
                          rel="noopener noreferrer"
                          fullWidth
                        >
                          View in Storybook
                        </Button>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </TabPanel>



            {/* Typography Demo Tab */}
            <TabPanel value={tabValue} index={1}>
              <Typography variant="h5" gutterBottom>
                Typography Scale
              </Typography>
              <Stack spacing={2}>
                <Typography variant="hero">Hero Text</Typography>
                <Typography variant="h1">Heading 1</Typography>
                <Typography variant="h2">Heading 2</Typography>
                <Typography variant="h3">Heading 3</Typography>
                <Typography variant="h4">Heading 4</Typography>
                <Typography variant="h5">Heading 5</Typography>
                <Typography variant="h6">Heading 6</Typography>
                <Typography variant="lead">Lead paragraph text for important content</Typography>
                <Typography variant="body1">
                  Body 1 text - the standard paragraph text for most content. 
                  This should be readable and comfortable for extended reading.
                </Typography>
                <Typography variant="body2">
                  Body 2 text - slightly smaller for secondary content
                </Typography>
                <Typography variant="small">Small text for fine print</Typography>
              </Stack>
            </TabPanel>

            {/* Button Demo Tab */}
            <TabPanel value={tabValue} index={2}>
              <Typography variant="h5" gutterBottom>
                Button Component Demo
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Interactive button states and variants
              </Typography>
              
              {/* Button States Grid Header */}
              <Box sx={{ mt: 3, mb: 4 }}>
                <Box sx={{ display: 'flex', gap: 2, mb: 2, alignItems: 'center' }}>
                  <Box sx={{ width: '25%' }}></Box>
                  <Box sx={{ width: '18%', textAlign: 'center' }}>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                      Default
                    </Typography>
                  </Box>
                  <Box sx={{ width: '18%', textAlign: 'center' }}>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                      Hover
                    </Typography>
                  </Box>
                  <Box sx={{ width: '18%', textAlign: 'center' }}>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                      Pressed
                    </Typography>
                  </Box>
                  <Box sx={{ width: '18%', textAlign: 'center' }}>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                      Focused
                    </Typography>
                  </Box>
                </Box>

                {/* Primary Large Buttons */}
                <Box sx={{ display: 'flex', gap: 2, mb: 2, alignItems: 'center' }}>
                  <Box sx={{ width: '25%' }}>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                      Primary - L
                    </Typography>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="primary" size="large" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="primary" size="large" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="primary" size="large" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="primary" size="large" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                </Box>

                {/* Primary Medium Buttons */}
                <Box sx={{ display: 'flex', gap: 2, mb: 2, alignItems: 'center' }}>
                  <Box sx={{ width: '25%' }}>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                      Primary - M
                    </Typography>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="primary" size="medium" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="primary" size="medium" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="primary" size="medium" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="primary" size="medium" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                </Box>

                {/* Secondary Large */}
                <Box sx={{ display: 'flex', gap: 2, mb: 2, alignItems: 'center' }}>
                  <Box sx={{ width: '25%' }}>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                      Secondary - L
                    </Typography>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="secondary" size="large" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="secondary" size="large" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="secondary" size="large" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="secondary" size="large" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                </Box>

                {/* Secondary Medium */}
                <Box sx={{ display: 'flex', gap: 2, mb: 2, alignItems: 'center' }}>
                  <Box sx={{ width: '25%' }}>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                      Secondary - M
                    </Typography>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="secondary" size="medium" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="secondary" size="medium" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="secondary" size="medium" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="secondary" size="medium" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                </Box>

                {/* Ghost Large */}
                <Box sx={{ display: 'flex', gap: 2, mb: 2, alignItems: 'center' }}>
                  <Box sx={{ width: '25%' }}>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                      Ghost - L
                    </Typography>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="ghost" size="large" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="ghost" size="large" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="ghost" size="large" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="ghost" size="large" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                </Box>

                {/* Ghost Medium */}
                <Box sx={{ display: 'flex', gap: 2, mb: 3, alignItems: 'center' }}>
                  <Box sx={{ width: '25%' }}>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                      Ghost - M
                    </Typography>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="ghost" size="medium" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="ghost" size="medium" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="ghost" size="medium" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                  <Box sx={{ width: '18%' }}>
                    <CustomButton variant="ghost" size="medium" fullWidth>
                      Shop Now
                    </CustomButton>
                  </Box>
                </Box>
              </Box>

              {/* Additional Components Demo */}
              <Divider sx={{ my: 4 }} />
              <Typography variant="h6" gutterBottom>
                Additional Components
              </Typography>
              
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle1" gutterBottom>Checkboxes & Radio Buttons</Typography>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <CheckCircle color="primary" />
                    <RadioButtonUnchecked color="primary" />
                    <ToggleOn color="primary" />
                    <ToggleOff color="disabled" />
                  </Stack>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle1" gutterBottom>Carousel Navigation</Typography>
                  <Stack direction="row" spacing={1}>
                    <Button variant="outlined" size="small">&lt;</Button>
                    <Button variant="outlined" size="small">&gt;</Button>
                  </Stack>
                </Grid>
              </Grid>
            </TabPanel>

            {/* Color Palette Tab */}
            <TabPanel value={tabValue} index={3}>
              <Typography variant="h5" gutterBottom>
                Color Palette
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Current brand color scheme and palette
              </Typography>
              
              <Grid container spacing={3}>
                <Grid item xs={12} md={4}>
                  <Typography variant="h6" gutterBottom>Primary Colors</Typography>
                  <Stack spacing={2}>
                    <Box sx={{ 
                      p: 2, 
                      backgroundColor: brandConfig.palette.primary.main,
                      color: brandConfig.palette.primary.contrastText,
                      borderRadius: 1
                    }}>
                      <Typography variant="body2">Primary Main</Typography>
                      <Typography variant="caption">{brandConfig.palette.primary.main}</Typography>
                    </Box>
                    <Box sx={{ 
                      p: 2, 
                      backgroundColor: brandConfig.palette.primary.light,
                      color: brandConfig.palette.primary.contrastText,
                      borderRadius: 1
                    }}>
                      <Typography variant="body2">Primary Light</Typography>
                      <Typography variant="caption">{brandConfig.palette.primary.light}</Typography>
                    </Box>
                    <Box sx={{ 
                      p: 2, 
                      backgroundColor: brandConfig.palette.primary.dark,
                      color: brandConfig.palette.primary.contrastText,
                      borderRadius: 1
                    }}>
                      <Typography variant="body2">Primary Dark</Typography>
                      <Typography variant="caption">{brandConfig.palette.primary.dark}</Typography>
                    </Box>
                  </Stack>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Typography variant="h6" gutterBottom>Secondary Colors</Typography>
                  <Stack spacing={2}>
                    <Box sx={{ 
                      p: 2, 
                      backgroundColor: brandConfig.palette.secondary.main,
                      color: brandConfig.palette.secondary.contrastText,
                      borderRadius: 1
                    }}>
                      <Typography variant="body2">Secondary Main</Typography>
                      <Typography variant="caption">{brandConfig.palette.secondary.main}</Typography>
                    </Box>
                    <Box sx={{ 
                      p: 2, 
                      backgroundColor: brandConfig.palette.secondary.light,
                      color: brandConfig.palette.secondary.contrastText,
                      borderRadius: 1
                    }}>
                      <Typography variant="body2">Secondary Light</Typography>
                      <Typography variant="caption">{brandConfig.palette.secondary.light}</Typography>
                    </Box>
                    <Box sx={{ 
                      p: 2, 
                      backgroundColor: brandConfig.palette.secondary.dark,
                      color: brandConfig.palette.secondary.contrastText,
                      borderRadius: 1
                    }}>
                      <Typography variant="body2">Secondary Dark</Typography>
                      <Typography variant="caption">{brandConfig.palette.secondary.dark}</Typography>
                    </Box>
                  </Stack>
                </Grid>
                {brandConfig.palette.accent && (
                  <Grid item xs={12} md={4}>
                    <Typography variant="h6" gutterBottom>Accent Colors</Typography>
                    <Stack spacing={2}>
                      <Box sx={{ 
                        p: 2, 
                        backgroundColor: brandConfig.palette.accent.main,
                        color: brandConfig.palette.accent.contrastText,
                        borderRadius: 1
                      }}>
                        <Typography variant="body2">Accent Main</Typography>
                        <Typography variant="caption">{brandConfig.palette.accent.main}</Typography>
                      </Box>
                      <Box sx={{ 
                        p: 2, 
                        backgroundColor: brandConfig.palette.accent.light,
                        color: brandConfig.palette.accent.contrastText,
                        borderRadius: 1
                      }}>
                        <Typography variant="body2">Accent Light</Typography>
                        <Typography variant="caption">{brandConfig.palette.accent.light}</Typography>
                      </Box>
                      <Box sx={{ 
                        p: 2, 
                        backgroundColor: brandConfig.palette.accent.dark,
                        color: brandConfig.palette.accent.contrastText,
                        borderRadius: 1
                      }}>
                        <Typography variant="body2">Accent Dark</Typography>
                        <Typography variant="caption">{brandConfig.palette.accent.dark}</Typography>
                      </Box>
                    </Stack>
                  </Grid>
                )}
              </Grid>
            </TabPanel>
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
});

ThemeDemo.displayName = 'ThemeDemo';

export default ThemeDemo;
