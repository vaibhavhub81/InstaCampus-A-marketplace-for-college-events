import React from 'react';
import { Box, Paper, Typography, Button } from '@mui/material';
import ChartCard from '../../components/common/ChartCard';

const data = {
  labels: ['Jan','Feb','Mar','Apr'],
  datasets: [{ label:'Revenue', data:[12000, 15000, 9000, 20000], borderColor:'#1976D2', backgroundColor:'rgba(25,118,210,0.1)' }]
};

export default function Reports() {
  return (
    <Box sx={{ p:3, ml:30 }}>
      <Paper sx={{ p:2 }}>
        <Typography variant="h6">Platform Reports</Typography>
        <Button sx={{ mt:1 }} variant="contained" onClick={() => alert('Download CSV (demo)')}>Export CSV</Button>
        <Box sx={{ mt:2 }}>
          <ChartCard title="Revenue Trend" data={data} />
        </Box>
      </Paper>
    </Box>
  );
}

