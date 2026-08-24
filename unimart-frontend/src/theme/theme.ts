import { createTheme } from '@mui/material/styles';

const unimartPalette = {
  primary: { main: '#00E5FF', contrastText: '#0B0F1A' },
  secondary: { main: '#FF5C7A', contrastText: '#ffffff' },
};

export const theme = createTheme({
  colorSchemes: {
    dark: {
      palette: {
        background: { default: '#0B0F1A', paper: '#141B2D' },
        text: { primary: '#FFFFFF', secondary: '#8B949E' },
        ...unimartPalette,
      }
    },
    light: {
      palette: {
        background: { default: '#F4F6FA', paper: '#FFFFFF' },
        text: { primary: '#0B0F1A', secondary: '#57606A' },
        ...unimartPalette,
      }
    }
  },
  typography: {
    fontFamily: '"Inter", system-ui, sans-serif',
    h1: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700 },
    h2: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700 },
    h3: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700 },
    h4: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700 },
    h5: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 500 },
    h6: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 500 },
    button: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 500, textTransform: 'none' },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          padding: '10px 24px',
          letterSpacing: '0.5px',
          '&.MuiButton-containedPrimary': {
            boxShadow: '0 4px 14px 0 rgba(0, 229, 255, 0.39)',
            '&:hover': {
              boxShadow: '0 6px 20px rgba(0, 229, 255, 0.6)',
            }
          }
        },
      }
    },
    MuiCssBaseline: {
      styleOverrides: `
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #8B949E; border-radius: 4px; }
      `,
    }
  }
});
