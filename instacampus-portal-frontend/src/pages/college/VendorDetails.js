import React from 'react';
import { Box, Paper, Typography, Button } from '@mui/material';
import { useParams } from 'react-router-dom';
import { vendors } from '../../data/dummyVendors';
import BookingModal from '../../components/common/BookingModal';

export default function VendorDetails({ sidebarWidth = 240 }) {
  const { id } = useParams();
  const v = vendors.find(x => x.id === id) || vendors[0];
  const [open, setOpen] = React.useState(false);

  return (
    <Box sx={{ p:3, bgcolor: '#121212', minHeight: '100vh' }}>
      <Box sx={{ ml: `${sidebarWidth}px`, width: `calc(100% - ${sidebarWidth}px)` }}>
        <Paper sx={{ p:3, bgcolor: '#1E1E1E', color: '#fff' }}>
          <Typography variant="h5" gutterBottom>
            {v.name} {v.verified && '(Verified)'}
          </Typography>
          <img
            src={v.image}
            alt=""
            style={{ width: '100%', maxHeight: 360, objectFit: 'cover', marginTop: 12, borderRadius: 8 }}
          />
          <Typography sx={{ mt:2 }}>
            {v.category} • ₹{v.price} • Rating: {v.rating}
          </Typography>
          <Button
            variant="contained"
            color="primary"
            sx={{ mt:2 }}
            onClick={() => setOpen(true)}
          >
            Book Now
          </Button>
        </Paper>

        <BookingModal
          open={open}
          onClose={() => setOpen(false)}
          vendor={v}
          onConfirm={() => alert('Booked (demo)')}
        />
      </Box>
    </Box>
  );
}
