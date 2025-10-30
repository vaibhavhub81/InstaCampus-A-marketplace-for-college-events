// src/components/common/SortOption.js
import React from 'react';
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';

export default function SortOptions({ value, onChange }) {
  return (
    <FormControl
      variant="outlined"
      size="small"
      sx={{ minWidth: 180, mb: 2, ml: 1 }} // spacing and margin for alignment
    >
      <InputLabel id="sort-label">Sort By</InputLabel>
      <Select
        labelId="sort-label"
        value={value}
        onChange={onChange}
        label="Sort By"
        sx={{
          color: '#fff',
          '.MuiOutlinedInput-notchedOutline': { borderColor: '#555' },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#888' },
          '.MuiSvgIcon-root': { color: '#fff' },
        }}
      >
        <MenuItem value="popularity">Popularity</MenuItem>
        <MenuItem value="priceLow">Price: Low to High</MenuItem>
        <MenuItem value="priceHigh">Price: High to Low</MenuItem>
        <MenuItem value="rating">Rating</MenuItem>
      </Select>
    </FormControl>
  );
}
