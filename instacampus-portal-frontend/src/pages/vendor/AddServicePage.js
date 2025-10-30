import React, { useState } from 'react';
import { Box, Typography, Paper, TextField, Button } from '@mui/material';

export default function AddServicePage({ sidebarWidth = 240 }) {
  const [service, setService] = useState({ title: '', price: '' });

  const handleSubmit = () => {
    // TODO: connect with Spring Boot API to add service
    console.log('Add Service:', service);
    alert('Service added (demo)');
    setService({ title: '', price: '' });
  };

  return (
    <Box sx={{ p: 3, bgcolor: '#121212', minHeight: '100vh' }}>
      <Box sx={{ ml: `${sidebarWidth}px`, width: `calc(100% - ${sidebarWidth}px)` }}>
        <Typography variant="h4" gutterBottom color="primary">Add New Service</Typography>
        <Paper sx={{ p: 3, bgcolor: '#1E1E1E' }}>
          <TextField
            fullWidth
            label="Service Title"
            variant="outlined"
            sx={{ mb: 2 }}
            value={service.title}
            onChange={(e) => setService({ ...service, title: e.target.value })}
          />
          <TextField
            fullWidth
            label="Price"
            variant="outlined"
            type="number"
            sx={{ mb: 2 }}
            value={service.price}
            onChange={(e) => setService({ ...service, price: e.target.value })}
          />
          <Button variant="contained" color="primary" onClick={handleSubmit}>Add Service</Button>
        </Paper>
      </Box>
    </Box>
  );
}
