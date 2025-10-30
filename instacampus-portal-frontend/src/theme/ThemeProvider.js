import React, { useMemo } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

export const ThemeProviderWrapper = ({ children }) => {
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: 'dark', // always dark
          primary: { main: '#1976D2' },
          secondary: { main: '#FBC02D' },
          background: { default: '#121212' },
          text: { primary: '#fff', secondary: '#B0B0B0' }
        },
        typography: { fontFamily: 'Roboto, Poppins, Arial' },
        shape: { borderRadius: 8 },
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
