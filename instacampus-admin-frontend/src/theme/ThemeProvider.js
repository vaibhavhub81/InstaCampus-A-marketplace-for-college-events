import React, { useMemo } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

export const ThemeProviderWrapper = ({ children }) => {
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: 'dark', // always dark
          primary: { main: '#1976D2' },   // blue accent
          secondary: { main: '#FBC02D' }, // yellow accent
          background: { default: '#121212', paper: '#1E1E1E' }, // dark background for cards/panels
          text: { primary: '#fff', secondary: '#ccc' },
        },
        typography: {
          fontFamily: 'Roboto, Poppins, Arial',
        },
        shape: {
          borderRadius: 8,
        },
        components: {
          MuiPaper: {
            styleOverrides: {
              root: { backgroundColor: '#1E1E1E' },
            },
          },
        },
      }),
    []
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};
