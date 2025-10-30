import React from 'react';
import { Paper, Typography } from '@mui/material';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function ChartCard({ title, data, options, sx }) {
  return (
    <Paper
      sx={{
        p: 2,
        bgcolor: '#1E1E1E',
        color: '#fff',
        borderRadius: 2,
        width: '100%',
        ...sx
      }}
      elevation={4}
    >
      <Typography variant="h6" sx={{ mb: 1 }}>
        {title}
      </Typography>
      <Line
        data={data}
        options={
          options || {
            responsive: true,
            plugins: {
              legend: { display: false },
              tooltip: { backgroundColor: '#121212', titleColor: '#fff', bodyColor: '#fff' }
            },
            scales: {
              x: { ticks: { color: '#fff' }, grid: { color: '#333' } },
              y: { ticks: { color: '#fff' }, grid: { color: '#333' } }
            }
          }
        }
      />
    </Paper>
  );
}
