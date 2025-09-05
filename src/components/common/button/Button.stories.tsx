import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';
import { Stack } from '@mui/material';

const meta = {
  title: 'Global Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Primary UI component for user interaction. Supports multiple variants, sizes, and states as defined in the BigCommerce theme system.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'tertiary', 'ghost', 'outline'],
      description: 'Visual style variant of the button',
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
      description: 'Size of the button',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disabled state of the button',
    },
    loading: {
      control: { type: 'boolean' },
      description: 'Loading state with spinner',
    },
    fullWidth: {
      control: { type: 'boolean' },
      description: 'Whether button should take full width of container',
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// Primary variants
export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'Shop Now',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Learn More',
  },
};

export const Tertiary: Story = {
  args: {
    variant: 'tertiary',
    children: 'Browse',
  },
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    children: 'Cancel',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'View Details',
  },
};

// Size variants
export const Sizes: Story = {
  render: () => (
    <Stack direction="row" spacing={2} alignItems="center">
      <Button variant="primary" size="small">
        Small
      </Button>
      <Button variant="primary" size="medium">
        Medium
      </Button>
      <Button variant="primary" size="large">
        Large
      </Button>
    </Stack>
  ),
};

// States
export const Loading: Story = {
  args: {
    variant: 'primary',
    loading: true,
    children: 'Processing...',
  },
};

export const Disabled: Story = {
  args: {
    variant: 'primary',
    disabled: true,
    children: 'Disabled',
  },
};

export const FullWidth: Story = {
  args: {
    variant: 'primary',
    fullWidth: true,
    children: 'Full Width Button',
  },
  parameters: {
    layout: 'padded',
  },
};

// All variants showcase
export const AllVariants: Story = {
  render: () => (
    <Stack spacing={3}>
      <Stack direction="row" spacing={2} flexWrap="wrap">
        <Button variant="primary" size="large">Primary Large</Button>
        <Button variant="secondary" size="large">Secondary Large</Button>
        <Button variant="tertiary" size="large">Tertiary Large</Button>
        <Button variant="ghost" size="large">Ghost Large</Button>
        <Button variant="outline" size="large">Outline Large</Button>
      </Stack>
      <Stack direction="row" spacing={2} flexWrap="wrap">
        <Button variant="primary" size="medium">Primary Medium</Button>
        <Button variant="secondary" size="medium">Secondary Medium</Button>
        <Button variant="tertiary" size="medium">Tertiary Medium</Button>
        <Button variant="ghost" size="medium">Ghost Medium</Button>
        <Button variant="outline" size="medium">Outline Medium</Button>
      </Stack>
      <Stack direction="row" spacing={2} flexWrap="wrap">
        <Button variant="primary" size="small">Primary Small</Button>
        <Button variant="secondary" size="small">Secondary Small</Button>
        <Button variant="tertiary" size="small">Tertiary Small</Button>
        <Button variant="ghost" size="small">Ghost Small</Button>
        <Button variant="outline" size="small">Outline Small</Button>
      </Stack>
    </Stack>
  ),
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'All button variants across different sizes. Switch themes using the theme selector in the toolbar to see how each brand renders these components.',
      },
    },
  },
};

// Theme comparison showcase
export const ThemeShowcase: Story = {
  render: () => (
    <Stack spacing={4}>
      <div>
        <h3 style={{ marginBottom: '16px' }}>Primary Buttons</h3>
        <Stack direction="row" spacing={2} flexWrap="wrap">
          <Button variant="primary" size="medium">Shop Now</Button>
          <Button variant="primary" size="medium" disabled>Disabled</Button>
          <Button variant="primary" size="medium" loading>Loading</Button>
        </Stack>
      </div>
      <div>
        <h3 style={{ marginBottom: '16px' }}>Secondary Buttons</h3>
        <Stack direction="row" spacing={2} flexWrap="wrap">
          <Button variant="secondary" size="medium">Learn More</Button>
          <Button variant="secondary" size="medium" disabled>Disabled</Button>
          <Button variant="secondary" size="medium" loading>Loading</Button>
        </Stack>
      </div>
      <div>
        <h3 style={{ marginBottom: '16px' }}>All Variants</h3>
        <Stack direction="row" spacing={2} flexWrap="wrap">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="tertiary">Tertiary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="outline">Outline</Button>
        </Stack>
      </div>
    </Stack>
  ),
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Comprehensive theme showcase. Use the theme selector in the toolbar to compare how different brands (Rustoleum Home, Rust-Oleum, WipeNew, Rust-O) style the same components.',
      },
    },
  },
};