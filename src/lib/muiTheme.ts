'use client'

import { createTheme } from '@mui/material/styles'

// Loaded with next/font in app/layout.tsx
const HEADING_FONT = 'var(--font-montserrat), sans-serif'
const BODY_FONT = 'var(--font-roboto), sans-serif'

export const geosTheme = createTheme({
  palette: {
    primary: {
      main: '#0D2B5E',
      light: '#1E40AF',
      dark: '#0A1F45',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#1E40AF',
      light: '#3B5FCC',
      contrastText: '#ffffff',
    },
    success: {
      main: '#166534',
      contrastText: '#ffffff',
    },
    error: {
      main: '#991B1B',
    },
    warning: {
      main: '#F9C80E',
    },
    background: {
      default: '#FFFFFF',
      paper: '#ffffff',
    },
    text: {
      primary: '#334155',
      secondary: '#56657C',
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
      fontFamily: HEADING_FONT,
      fontWeight: 600,
      textTransform: 'none',
      letterSpacing: '0.01em',
    },
  },
  components: {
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
          backgroundColor: '#0D2B5E',
          '&:hover': { backgroundColor: '#1E40AF' },
        },
        outlinedPrimary: {
          borderWidth: '1.5px',
          borderColor: '#D8E0EB',
          color: '#334155',
          '&:hover': { borderWidth: '1.5px', borderColor: '#0D2B5E', backgroundColor: 'transparent' },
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
              borderColor: '#D8E0EB',
              borderWidth: '1px',
            },
            '&:hover fieldset': {
              borderColor: '#A9B8CD',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#0D2B5E',
              borderWidth: '1.5px',
            },
          },
          '& .MuiInputLabel-root': {
            fontFamily: BODY_FONT,
            color: '#56657C',
            '&.Mui-focused': {
              color: '#0D2B5E',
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
