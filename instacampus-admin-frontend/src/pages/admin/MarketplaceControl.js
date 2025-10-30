import React from 'react';
import { Box, Paper, Typography, Button } from '@mui/material';

export default function MarketplaceControl() {
  return (
    <Box sx={{ p:3, ml:30 }}>
      <Paper sx={{ p:2 }}>
        <Typography variant="h6">Marketplace Categories & Bundles</Typography>
        <Button sx={{ mt:2 }} variant="contained" onClick={() => alert('Open add category (demo)')}>Add Category</Button>
        <Button sx={{ ml:2, mt:2 }} variant="outlined" onClick={() => alert('Open add bundle (demo)')}>Add Bundle</Button>
      </Paper>
    </Box>
  );
}

