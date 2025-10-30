import React from 'react';
import { TextField, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

export default function SearchBar({ value, onChange }) {
  return (
    <TextField
      variant="outlined"
      placeholder="Search services or vendors..."
      value={value}
      onChange={onChange}
      fullWidth
      sx={{ mb: 2, bgcolor: '#1E1E1E', borderRadius: 1 }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon sx={{ color: '#fff' }} />
          </InputAdornment>
        ),
        style: { color: '#fff' },
      }}
    />
  );
}
