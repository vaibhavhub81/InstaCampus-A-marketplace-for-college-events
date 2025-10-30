import React, { useState, useMemo } from 'react';
import { Box, Grid } from '@mui/material';
import BookingModal from '../../components/common/BookingModal';
import { vendors } from '../../data/dummyVendors';
import { useNavigate } from 'react-router-dom';

import SearchBar from '../../components/common/SearchBar';
import CategoryFilter from '../../components/common/CategoryFilter';
import SortOptions from '../../components/common/SortOption';
import VendorCard from '../../components/common/VendorCard';

export default function Marketplace({ sidebarWidth = 240 }) {
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('popularity');

  const nav = useNavigate();

  const book = (v) => { setSelected(v); setOpen(true); };
  const viewVendor = (id) => nav(`/vendor/${id}`);

  const categories = useMemo(() => ['All', 'Catering', 'Stage', 'Decor', 'Music'], []);

  const filteredVendors = useMemo(() => {
    let data = [...vendors];
    if (category !== 'All') data = data.filter(v => v.category === category);
    if (search) data = data.filter(v => v.name.toLowerCase().includes(search.toLowerCase()));
    if (sort === 'priceLow') data.sort((a,b) => a.price - b.price);
    if (sort === 'priceHigh') data.sort((a,b) => b.price - a.price);
    if (sort === 'rating') data.sort((a,b) => b.rating - a.rating);
    return data;
  }, [category, search, sort]);

  return (
    <Box sx={{ p: 3, bgcolor: '#121212', minHeight: '100vh' }}>
      <Box sx={{ ml: `${sidebarWidth}px`, width: `calc(100% - ${sidebarWidth}px)` }}>
        <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} />
        <CategoryFilter categories={categories} selected={category} onSelect={setCategory} />
        <SortOptions value={sort} onChange={(e) => setSort(e.target.value)} />

        <Grid container spacing={2}>
          {filteredVendors.map((v) => (
            <Grid item xs={12} sm={6} md={3} key={v.id}>
              <VendorCard vendor={v} onBook={book} onView={viewVendor} />
            </Grid>
          ))}
        </Grid>

        <BookingModal
          open={open}
          onClose={() => setOpen(false)}
          vendor={selected}
          onConfirm={() => alert('Booked (demo)')}
        />
      </Box>
    </Box>
  );
}
