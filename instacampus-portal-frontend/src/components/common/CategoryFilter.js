import React from 'react';
import { Box, Chip } from '@mui/material';

export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
      {categories.map((cat) => (
        <Chip
          key={cat}
          label={cat}
          clickable
          color={selected === cat ? 'primary' : 'default'}
          onClick={() => onSelect(cat)}
        />
      ))}
    </Box>
  );
}
