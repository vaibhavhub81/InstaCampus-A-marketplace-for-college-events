import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import CountUp from 'react-countup';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { motion } from 'framer-motion';

export default function StatCard({ label, value, icon, trend = 'up', trendValue = 0 }) {
  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ width: '100%' }}>
      <Card sx={{ bgcolor: '#1E1E1E', color: '#fff', width: '100%' }} elevation={4}>
        <CardContent>
          <Box display="flex" alignItems="center" justifyContent="space-between">
            <Box>
              <Typography variant="subtitle2" color="text.secondary">{label}</Typography>
              <Typography variant="h5" sx={{ mt: 1 }}>
                <CountUp end={value} duration={1.5} />
              </Typography>
              {trendValue !== 0 && (
                <Box display="flex" alignItems="center" mt={0.5}>
                  {trend === 'up' ? <ArrowUpwardIcon fontSize="small" color="success" /> :
                   <ArrowDownwardIcon fontSize="small" color="error" />}
                  <Typography variant="body2" color={trend === 'up' ? 'success.main' : 'error.main'} ml={0.5}>
                    {trendValue}%
                  </Typography>
                </Box>
              )}
            </Box>
            <Box sx={{ fontSize: 40, opacity: 0.4 }}>{icon}</Box>
          </Box>
        </CardContent>
      </Card>
    </motion.div>

  );
}
