'use client';

import { createTheme, responsiveFontSizes } from '@mui/material/styles';

const baseTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#00D9FF',
      light: '#5CEFFF',
      dark: '#00A8C7',
      contrastText: '#0A1628',
    },
    secondary: {
      main: '#FF6B9D',
      light: '#FF9DC4',
      dark: '#C73E70',
      contrastText: '#0A1628',
    },
    background: {
      default: '#0A1628',
      paper: '#0F1F38',
    },
    success: {
      main: '#00E676',
      light: '#66FFA6',
      dark: '#00B248',
    },
    error: {
      main: '#FF5252',
      light: '#FF8A80',
      dark: '#C62828',
    },
    warning: {
      main: '#FFD740',
      light: '#FFE57F',
      dark: '#FFA000',
    },
    text: {
      primary: '#E8F4F8',
      secondary: '#8BA4B4',
    },
    divider: 'rgba(0, 217, 255, 0.12)',
  },
  typography: {
    fontFamily: '"DM Sans", "Inter", "Segoe UI", sans-serif',
    h1: {
      fontFamily: '"Sora", "Space Grotesk", sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontFamily: '"Sora", "Space Grotesk", sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.01em',
    },
    h3: {
      fontFamily: '"Sora", "Space Grotesk", sans-serif',
      fontWeight: 600,
    },
    h4: {
      fontFamily: '"Sora", "Space Grotesk", sans-serif',
      fontWeight: 600,
    },
    h5: {
      fontFamily: '"DM Sans", sans-serif',
      fontWeight: 600,
    },
    h6: {
      fontFamily: '"DM Sans", sans-serif',
      fontWeight: 600,
    },
    button: {
      fontFamily: '"DM Sans", sans-serif',
      fontWeight: 600,
      textTransform: 'none',
      letterSpacing: '0.02em',
    },
    body1: {
      fontFamily: '"DM Sans", sans-serif',
      lineHeight: 1.7,
    },
    body2: {
      fontFamily: '"DM Sans", sans-serif',
      lineHeight: 1.6,
    },
    caption: {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '0.75rem',
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundImage: `
            radial-gradient(ellipse at 20% 0%, rgba(0, 217, 255, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 100%, rgba(255, 107, 157, 0.06) 0%, transparent 50%),
            linear-gradient(180deg, #0A1628 0%, #0F1F38 100%)
          `,
          backgroundAttachment: 'fixed',
          minHeight: '100vh',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: '10px 24px',
          fontSize: '0.95rem',
          boxShadow: 'none',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            boxShadow: '0 4px 20px rgba(0, 217, 255, 0.25)',
            transform: 'translateY(-1px)',
          },
        },
        contained: {
          background: 'linear-gradient(135deg, #00D9FF 0%, #00A8C7 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #5CEFFF 0%, #00D9FF 100%)',
          },
        },
        containedSecondary: {
          background: 'linear-gradient(135deg, #FF6B9D 0%, #C73E70 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #FF9DC4 0%, #FF6B9D 100%)',
          },
        },
        outlined: {
          borderWidth: 2,
          '&:hover': {
            borderWidth: 2,
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: 'rgba(15, 31, 56, 0.8)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(0, 217, 255, 0.08)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: 'rgba(15, 31, 56, 0.6)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(0, 217, 255, 0.1)',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            border: '1px solid rgba(0, 217, 255, 0.2)',
            boxShadow: '0 12px 40px rgba(0, 0, 0, 0.4)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: 'rgba(10, 22, 40, 0.6)',
            '& fieldset': {
              borderColor: 'rgba(0, 217, 255, 0.15)',
              borderWidth: 2,
            },
            '&:hover fieldset': {
              borderColor: 'rgba(0, 217, 255, 0.3)',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#00D9FF',
            },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '0.75rem',
          fontWeight: 500,
        },
        colorSuccess: {
          backgroundColor: 'rgba(0, 230, 118, 0.15)',
          color: '#00E676',
          border: '1px solid rgba(0, 230, 118, 0.3)',
        },
        colorError: {
          backgroundColor: 'rgba(255, 82, 82, 0.15)',
          color: '#FF5252',
          border: '1px solid rgba(255, 82, 82, 0.3)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(10, 22, 40, 0.9)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(0, 217, 255, 0.1)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          border: '1px solid',
        },
        standardSuccess: {
          backgroundColor: 'rgba(0, 230, 118, 0.1)',
          borderColor: 'rgba(0, 230, 118, 0.3)',
          color: '#00E676',
        },
        standardError: {
          backgroundColor: 'rgba(255, 82, 82, 0.1)',
          borderColor: 'rgba(255, 82, 82, 0.3)',
          color: '#FF5252',
        },
        standardWarning: {
          backgroundColor: 'rgba(255, 215, 64, 0.1)',
          borderColor: 'rgba(255, 215, 64, 0.3)',
          color: '#FFD740',
        },
        standardInfo: {
          backgroundColor: 'rgba(0, 217, 255, 0.1)',
          borderColor: 'rgba(0, 217, 255, 0.3)',
          color: '#00D9FF',
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          backgroundColor: 'rgba(0, 217, 255, 0.1)',
        },
        bar: {
          borderRadius: 4,
          background: 'linear-gradient(90deg, #00D9FF 0%, #FF6B9D 100%)',
        },
      },
    },
  },
});

export const theme = responsiveFontSizes(baseTheme);

