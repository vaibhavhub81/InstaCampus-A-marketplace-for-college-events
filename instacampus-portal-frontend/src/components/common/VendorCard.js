import React from 'react';
import { Card, CardMedia, CardContent, Typography, Button, Chip, Box } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';

export default function VendorCard({ vendor, onBook, onView }) {
  return (
    <Card sx={{ bgcolor: '#1E1E1E', color: '#fff', height: '100%' }}>
      <CardMedia component="img" height="160" image={vendor.image} />
      <CardContent>
        <Typography variant="h6">
          {vendor.name} {vendor.verified && <Chip label="Verified" size="small" />}
        </Typography>
        <Typography variant="body2">
          {vendor.category} • ₹{vendor.price} • {vendor.rating} <StarIcon fontSize="small" sx={{ color: '#FBC02D' }} />
        </Typography>
        <Box sx={{ mt: 2 }}>
          <Button variant="contained" onClick={() => onBook(vendor)}>Book</Button>
          <Button sx={{ ml: 1 }} variant="outlined" onClick={() => onView(vendor.id)}>View</Button>
        </Box>
      </CardContent>
    </Card>
  );
}
