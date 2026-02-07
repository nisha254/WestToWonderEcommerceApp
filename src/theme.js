// Waste to Wonder - Color Theme
// Dark Grey/Charcoal → Factory / waste / industrial side (problem)
// Green gradient → Nature / solution / sustainability (solution)

const COLORS = {
  // Primary Colors - Waste to Wonder Theme
  darkGrey: '#2c2c2c',        // Waste - Industrial/Dark side
  charcoal: '#3a3a3a',        // Waste - Darker variant
  lightGrey: '#6b6b6b',       // Waste - Light grey for text
  
  lightGreen: '#8bc34a',      // Wonder - Light green (nature, growth)
  mediumGreen: '#4caf50',     // Wonder - Medium green (primary action)
  darkGreen: '#2e7d32',       // Wonder - Dark green (deep nature, primary)
  accentGreen: '#7cb342',     // Wonder - Accent green

  // Neutral Colors
  white: '#ffffff',
  black: '#000000',
  lightBg: '#f9f9f9',
  borderGrey: '#e8e8e8',
  textDark: '#333333',
  textLight: '#666666',
  textMuted: '#999999',

  // Status Colors
  success: '#4caf50',         // Green
  warning: '#ff9800',         // Orange
  error: '#f44336',           // Red
  info: '#2196f3',            // Blue
};

const BRAND = {
  name: 'Waste to Wonder',
  tagline: 'Transform Waste Into Wonder',
  colors: {
    waste: COLORS.darkGrey,       // Grey
    to: COLORS.lightGreen,        // Green transition
    wonder: COLORS.darkGreen,     // Green positive
  },
};

const theme = {
  colors: {
    // Primary Actions (Green - Solution/Hope side)
    primary: COLORS.mediumGreen,
    primaryDark: COLORS.darkGreen,
    primaryLight: COLORS.lightGreen,
    
    // Secondary (Grey - Problem side)
    secondary: COLORS.darkGrey,
    secondaryLight: COLORS.lightGrey,
    
    // Accent
    accent: COLORS.accentGreen,
    
    // Status
    success: COLORS.success,
    warning: COLORS.warning,
    error: COLORS.error,
    info: COLORS.info,
    
    // Neutral
    danger: COLORS.error,
    muted: COLORS.textMuted,
    background: COLORS.white,
    card: COLORS.lightBg,
    highlight: COLORS.lightGreen,
    border: COLORS.borderGrey,
    text: COLORS.textDark,
    textLight: COLORS.textLight,
  },
  spacing: {
    xs: 6,
    sm: 12,
    md: 16,
    lg: 24,
    xl: 32,
  },
};

export { COLORS, BRAND };
export default theme;
