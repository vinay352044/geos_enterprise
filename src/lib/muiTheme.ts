'use client'

import { createTheme } from '@mui/material/styles'

// Loaded with next/font in app/layout.tsx
const HEADING_FONT = 'var(--font-archivo), sans-serif'
const BODY_FONT = 'var(--font-instrument), sans-serif'

export const geosTheme = createTheme({
  palette: {
    primary: {
      main: '#17336E',
      light: '#2A5BB8',
      dark: '#0E141F',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#0E141F',
      light: '#1C2E5A',
      contrastText: '#ffffff',
    },
    success: {
      main: '#166534',
      contrastText: '#ffffff',
    },
    error: {
      main: '#B81D33',
    },
    warning: {
      main: '#F6C21C',
    },
    background: {
      default: '#FFFFFF',
      paper: '#ffffff',
    },
    text: {
      primary: '#1A2238',
      secondary: '#4A5672',
    },
  },
  typography: {
    fontFamily: BODY_FONT,
    h1: { fontFamily: HEADING_FONT, fontWeight: 800 },
    h2: { fontFamily: HEADING_FONT, fontWeight: 700 },
    h3: { fontFamily: HEADING_FONT, fontWeight: 600 },
    h4: { fontFamily: HEADING_FONT, fontWeight: 600 },
    h5: { fontFamily: HEADING_FONT, fontWeight: 600 },
    h6: { fontFamily: HEADING_FONT, fontWeight: 600 },
    button: {
      fontFamily: BODY_FONT,
      fontWeight: 600,
      textTransform: 'none',
      letterSpacing: '0.01em',
    },
  },
  components: {
    // The site is night; admin sets its own light surface in app/admin/layout.tsx
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#0E141F',
          color: '#F3F5FA',
          fontSize: '17px',
          lineHeight: 1.55,
          overflowX: 'clip',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          minHeight: '44px',
          padding: '12px 24px',
          fontSize: '14px',
          boxShadow: 'none',
          '&:hover': { boxShadow: 'none' },
        },
        containedPrimary: {
          backgroundColor: '#17336E',
          '&:hover': { backgroundColor: '#0E141F' },
        },
        outlinedPrimary: {
          borderWidth: '1.5px',
          borderColor: '#76839F',
          color: '#1A2238',
          '&:hover': { borderWidth: '1.5px', borderColor: '#17336E', backgroundColor: 'transparent' },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            minHeight: '48px',
            borderRadius: '8px',
            backgroundColor: '#FFFFFF',
            '& fieldset': {
              borderColor: '#76839F',
              borderWidth: '1px',
            },
            '&:hover fieldset': {
              borderColor: '#4A5672',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#17336E',
              borderWidth: '1.5px',
            },
          },
          '& .MuiInputLabel-root': {
            fontFamily: BODY_FONT,
            color: '#4A5672',
            '&.Mui-focused': {
              color: '#17336E',
            },
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '14px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.04)',
          border: '1px solid rgba(0,0,0,0.06)',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: BODY_FONT,
          fontWeight: 500,
          borderRadius: '8px',
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        select: {
          minHeight: '48px',
          display: 'flex',
          alignItems: 'center',
        },
      },
    },
  },
  shape: { borderRadius: 8 },
})
