import React from 'react';
import { Box, Paper, TextField, Button, Typography } from '@mui/material';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function CollegeLogin() {
  const { login } = useAuth();
  const nav = useNavigate();

  const doLogin = (e) => {
    e.preventDefault();
    login({ role: 'college', name: 'Demo College' });
    nav('/marketplace');
  };

  return (
    <Box sx={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center' }}>
      <Paper sx={{ p: 4, width: 420 }}>
        <Typography variant="h5">College Login</Typography>
        <form onSubmit={doLogin}>
          <TextField label="College Email" fullWidth sx={{ mt: 2 }} />
          <TextField label="Password" type="password" fullWidth sx={{ mt: 2 }} />
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 3 }}>Login</Button>
          <Button sx={{ mt:1 }} onClick={() => nav('/college/register')}>Register as College</Button>
        </form>
      </Paper>
    </Box>
  );
}

