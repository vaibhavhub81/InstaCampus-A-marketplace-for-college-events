import React from 'react';
import { Box, Paper, TextField, Button, Typography } from '@mui/material';
import { useAuth } from '../../context/AuthContext';

export default function AdminLogin() {
  const { login } = useAuth();

  const doLogin = (e) => {
    e.preventDefault();
    login({ role: 'admin', name: 'Admin' });
    window.location.href = '/admin/dashboard';
  };

  return (
    <Box sx={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center' }}>
      <Paper sx={{ p: 4, width: 420 }}>
        <Typography variant="h5">Admin Login</Typography>
        <form onSubmit={doLogin}>
          <TextField label="Email" fullWidth sx={{ mt: 2 }} />
          <TextField label="Password" type="password" fullWidth sx={{ mt: 2 }} />
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 3 }}>Login</Button>
        </form>
      </Paper>
    </Box>
  );
}

