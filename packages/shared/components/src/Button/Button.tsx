import React from 'react';
import type { LoadingButtonProps } from "@mui/lab/LoadingButton";
import LoadingButton from "@mui/lab/LoadingButton";
import { styled, useTheme } from '@mui/material/styles';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'outline';
export type ButtonSize = 'small' | 'medium' | 'large';

export interface ButtonProps extends Omit<LoadingButtonProps, 'variant' | 'size'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children?: React.ReactNode;
}

// Styled LoadingButton that applies theme-aware styling
const StyledLoadingButton = styled(LoadingButton, {
  shouldForwardProp: (prop) => !['themeVariant', 'themeSize'].includes(prop as string),
})<{ themeVariant: ButtonVariant; themeSize: ButtonSize }>(({ theme, themeVariant, themeSize }) => {
  // Get the current brand config from the theme context
  const brandConfig = (theme as any).brandConfig;
  
  if (!brandConfig || !brandConfig.components?.buttons?.variants?.[themeVariant]) {
    return {};
  }
  
  const variantConfig = brandConfig.components.buttons.variants[themeVariant];
  const padding = brandConfig.components.buttons.padding[themeSize] || brandConfig.components.buttons.padding.medium;
  const borderRadius = brandConfig.components.buttons.borderRadius;
  
  return {
    borderRadius,
    padding,
    backgroundColor: variantConfig.backgroundColor,
    color: variantConfig.color,
    border: variantConfig.borderWidth ? `${variantConfig.borderWidth} solid ${variantConfig.borderColor}` : 'none',
    textTransform: 'none',
    fontWeight: brandConfig.typography?.fontWeights?.medium || 500,
    transition: 'all 0.2s ease-in-out',
    
    '&:hover:not(:disabled)': {
      backgroundColor: variantConfig.hover.backgroundColor,
      color: variantConfig.hover.color || variantConfig.color,
      borderColor: variantConfig.hover.borderColor || variantConfig.borderColor,
      transform: 'translateY(-1px)',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.12)',
    },
    
    '&:active:not(:disabled)': {
      backgroundColor: variantConfig.active.backgroundColor,
      color: variantConfig.active.color || variantConfig.color,
      borderColor: variantConfig.active.borderColor || variantConfig.borderColor,
      transform: 'translateY(0px)',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.12)',
    },
    
    '&:disabled': {
      backgroundColor: variantConfig.disabled.backgroundColor,
      color: variantConfig.disabled.color,
      borderColor: variantConfig.disabled.borderColor || variantConfig.borderColor,
      transform: 'none',
      boxShadow: 'none',
    },
    
    '&:focus-visible': {
      outline: `2px solid ${theme.palette.primary.main}`,
      outlineOffset: '2px',
    },
  };
});

export const Button = React.memo<ButtonProps>(({ 
  variant = 'primary', 
  size = 'medium',
  fullWidth = false,
  children,
  ...props 
}) => {
  const theme = useTheme();
  const brandConfig = (theme as any).brandConfig;
  
  // Fallback to MUI standard variants if theme config is not available
  if (!brandConfig?.components?.buttons?.variants?.[variant]) {
    return (
      <LoadingButton
        variant="contained"
        size={size}
        fullWidth={fullWidth}
        {...props}
      >
        {children}
      </LoadingButton>
    );
  }
  
  return (
    <StyledLoadingButton
      // Use 'contained' as base variant for MUI, styling comes from our theme
      variant="contained"
      size={size}
      fullWidth={fullWidth}
      themeVariant={variant}
      themeSize={size}
      {...props}
    >
      {children}
    </StyledLoadingButton>
  );
});

Button.displayName = 'Button';

export default Button;
