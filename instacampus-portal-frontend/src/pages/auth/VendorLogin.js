import React from 'react';
import { Box, Paper, TextField, Button, Typography } from '@mui/material';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function VendorLogin() {
  const { login } = useAuth();
  const nav = useNavigate();

  const doLogin = (e) => {
    e.preventDefault();
    login({ role: 'vendor', name: 'Demo Vendor' });
    nav('/vendor/dashboard');
  };

  return (
    <Box sx={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center' }}>
      <Paper sx={{ p: 4, width: 420 }}>
        <Typography variant="h5">Vendor Login</Typography>
        <form onSubmit={doLogin}>
          <TextField label="Vendor Email" fullWidth sx={{ mt: 2 }} />
          <TextField label="Password" type="password" fullWidth sx={{ mt: 2 }} />
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 3 }}>Login</Button>
          <Button sx={{ mt:1 }} onClick={() => nav('/vendor/register')}>Register as Vendor</Button>
        </form>
      </Paper>
    </Box>
  );
}

