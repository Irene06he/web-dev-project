import Paper from '@mui/material/Paper';
import InputBase from '@mui/material/InputBase';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';
import DirectionsIcon from '@mui/icons-material/Directions';

import { useEffect, useState } from 'react';
import { validateAddress } from './validateAddress';

export default function SearchInput({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [errors, setErrors] = useState('');
  const [searchLocation, setSearchLocation] = useState({ latitude: null, longitude: null });

  useEffect(() => {
    console.log('Updated location:', searchLocation);
  }, [searchLocation]);

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmedTerm = searchTerm.trim();
    if (!trimmedTerm) return;

    setSearchTerm('');
    setErrors('');

    try {
      const coordinates = await validateAddress(trimmedTerm);
      setSearchLocation(coordinates);

      onSearch(trimmedTerm, coordinates);
    } catch (error) {
      setErrors(error.message || 'Invalid address');
    }
  }


  return (
    <Paper
      onSubmit={handleSubmit}
      component="form"
      sx={{
        p: '2px 4px', display: 'flex', alignItems: 'center', width: 400, ml: { xs: '20px', sm: '110px' }, borderRadius: '12px',
        position: 'relative',
        zIndex: 1000,
        top: '10px'
      }}
    >
      <InputBase
        sx={{ ml: 1, flex: 1, backgroundColor: '#ffffff' }}
        placeholder="Search nearby bathroom"
        inputProps={{ 'aria-label': 'search near by bathrooms' }}

        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
      />
      <IconButton type="button" sx={{ p: '10px', backgroundColor: "#ffffff" }} aria-label="search" onClick="submit">
        <SearchIcon />
      </IconButton>
      <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical" />
      <IconButton color="primary" sx={{ p: '10px', backgroundColor: "#ffffff" }} aria-label="directions">
        <DirectionsIcon />
      </IconButton>
    </Paper>
  );
}
