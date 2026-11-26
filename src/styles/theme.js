/**
 * Design Tokens & Visual Theme Configuration
 * Based on Project Specification (file.md)
 */
export const theme = {
  colors: {
    navy: {
      DEFAULT: '#10233F',
      deep: '#0A1728',
      light: '#1B2E4B',
    },
    offwhite: {
      DEFAULT: '#F7F6F2',
      paper: '#FBFBF9',
      warm: '#F4F2EB',
    },
    white: '#FFFFFF',
    gold: {
      DEFAULT: '#C7A66A',
      light: '#DFC699',
      dark: '#9E7E45',
    },
    charcoal: {
      DEFAULT: '#252A32',
      light: '#3D4450',
      muted: '#636B78',
    },
  },
  fonts: {
    serif: '"DM Serif Display", "Playfair Display", Georgia, serif',
    sans: 'Inter, system-ui, -apple-system, sans-serif',
  },
  radii: {
    none: '0px',
    subtle: '2px',
    card: '4px',
    pill: '9999px',
  },
};

export default theme;
