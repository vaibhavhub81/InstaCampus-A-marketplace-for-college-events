import React from 'react';
import { Paper, Typography, Box } from '@mui/material';
import { motion } from 'framer-motion';

export default function StatCard({ label, value, icon, sx }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} style={{ flex: '1 1 22%' }}>
      <Paper
        sx={{
          p: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          bgcolor: '#1E1E1E',
          color: '#fff',
          borderRadius: 2,
          width: '100%',
          ...sx,
        }}
        elevation={4}
      >
        <Box>
          <Typography variant="subtitle2" color="text.secondary">
            {label}
          </Typography>
          <Typography variant="h5" sx={{ mt: 0.5 }}>
            {value}
          </Typography>
        </Box>
        <Box sx={{ fontSize: 40, opacity: 0.4 }}>{icon}</Box>
      </Paper>
    </motion.div>
  );
}
