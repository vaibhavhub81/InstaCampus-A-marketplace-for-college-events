import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { ThemeProviderWrapper } from './theme/ThemeProvider';
import { AuthProvider } from './context/AuthContext';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProviderWrapper>
      <AuthProvider>
        <App />
      </AuthProvider>
    </ThemeProviderWrapper>
  </React.StrictMode>
);
