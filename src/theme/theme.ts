/**
 * Legacy theme file - now redirects to the new theming system
 * This file is kept for backward compatibility but should use the new
 * multi-brand theming system going forward.
 */

import { createTheme } from "@mui/material/styles";
import { rustoleumHomeTheme } from './brands/rustoleumHome';
import { createMuiThemeOptions } from './masterTheme';

// Create the default theme using Rustoleum Home brand
const defaultThemeOptions = createMuiThemeOptions(rustoleumHomeTheme);

export const theme = createTheme(defaultThemeOptions);

// Re-export for backward compatibility
export default theme;
