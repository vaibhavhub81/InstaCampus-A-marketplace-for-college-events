import React from 'react';
import { Modal, Box, Typography, Button } from '@mui/material';

export default function ActionModal({ open, handleClose, title, content }) {
  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                 bgcolor: '#1E1E1E', color: '#fff', p: 4, borderRadius: 2, minWidth: 300 }}>
        <Typography variant="h6" gutterBottom>{title}</Typography>
        <Typography variant="body2" sx={{ mb: 3 }}>{content}</Typography>
        <Box display="flex" justifyContent="flex-end" gap={2}>
          <Button variant="contained" color="primary" onClick={handleClose}>Confirm</Button>
          <Button variant="outlined" color="secondary" onClick={handleClose}>Cancel</Button>
        </Box>
      </Box>
    </Modal>
  );
}
