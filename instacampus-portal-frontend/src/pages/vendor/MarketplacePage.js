import React, { useState } from 'react';
import { Box, Typography, Grid, Card, CardMedia, CardContent, Button } from '@mui/material';

const demoVendors = [
  { id: 1, name: 'Campus Catering', category: 'Catering', price: 25000, image: 'https://via.placeholder.com/300' },
  { id: 2, name: 'Stage & Lights Co.', category: 'Stage/Lighting', price: 40000, image: 'https://via.placeholder.com/300' }
];

export default function MarketplacePage({ sidebarWidth = 240 }) {
  const [vendors, setVendors] = useState(demoVendors);

  return (
    <Box sx={{ p: 3, bgcolor: '#121212', minHeight: '100vh' }}>
      <Box sx={{ ml: `${sidebarWidth}px`, width: `calc(100% - ${sidebarWidth}px)` }}>
        <Typography variant="h4" gutterBottom color="primary">Marketplace</Typography>
        <Grid container spacing={2}>
          {vendors.map(v => (
            <Grid item xs={12} md={3} key={v.id}>
              <Card sx={{ bgcolor: '#1E1E1E', color: '#fff' }}>
                <CardMedia component="img" height="140" image={v.image} />
                <CardContent>
                  <Typography variant="h6">{v.name}</Typography>
                  <Typography variant="body2">{v.category} • ₹{v.price}</Typography>
                  <Button variant="contained" sx={{ mt: 2 }} onClick={() => alert('Book (demo)')}>Book</Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
