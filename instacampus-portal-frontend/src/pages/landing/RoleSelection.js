import React from 'react';
import { Box, Button, Typography, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function RoleSelection() {
  const nav = useNavigate();
  return (
    <Box sx={{ p: 6, display:'flex', gap: 4, justifyContent: 'center' }}>
      <Paper sx={{ p: 4, width: 320 }}>
        <Typography variant="h6">Continue as College</Typography>
        <Typography sx={{ mt: 1 }}>Access campus marketplace & bookings</Typography>
        <Button sx={{ mt: 3 }} variant="contained" onClick={() => nav('/college/login')}>College Login</Button>
      </Paper>

      <Paper sx={{ p: 4, width: 320 }}>
        <Typography variant="h6">Continue as Vendor</Typography>
        <Typography sx={{ mt: 1 }}>Manage your services & bookings</Typography>
        <Button sx={{ mt: 3 }} variant="contained" onClick={() => nav('/vendor/login')}>Vendor Login</Button>
      </Paper>
    </Box>
  );
}

