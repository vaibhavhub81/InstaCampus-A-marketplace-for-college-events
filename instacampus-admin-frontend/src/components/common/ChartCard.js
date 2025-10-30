import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function ChartCard({ title, data }) {
  return (
    <Card sx={{ bgcolor: '#1E1E1E', color: '#fff', width: '100%' }} elevation={4}>
      <CardContent>
        <Typography variant="h6" gutterBottom>{title}</Typography>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data.labels.map((label, i) => ({ name: label, value: data.datasets[0].data[i] }))}>
            <CartesianGrid stroke="#333" strokeDasharray="5 5" />
            <XAxis dataKey="name" stroke="#fff" />
            <YAxis stroke="#fff" />
            <Tooltip contentStyle={{ backgroundColor: '#121212', border: 'none', color: '#fff' }} />
            <Line type="monotone" dataKey="value" stroke={data.datasets[0].borderColor} strokeWidth={3} dot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>

  );
}
