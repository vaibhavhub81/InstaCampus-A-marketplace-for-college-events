import React from 'react';
import { SnackbarProvider, useSnackbar } from 'notistack';

export const NotificationProvider = ({ children }) => (
  <SnackbarProvider maxSnack={5} anchorOrigin={{ vertical: 'top', horizontal: 'right' }}>
    {children}
  </SnackbarProvider>
);

export const useNotify = () => {
  const { enqueueSnackbar } = useSnackbar();
  return enqueueSnackbar;
};
