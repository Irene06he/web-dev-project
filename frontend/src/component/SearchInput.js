import Paper from '@mui/material/Paper';
import InputBase from '@mui/material/InputBase';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';
import DirectionsIcon from '@mui/icons-material/Directions';

export default function SearchInput() {
  return (
    <Paper
      component="form"
      sx={{p: '2px 4px', display: 'flex', alignItems: 'center', justifyContent:{xs:'center'} ,width: {sm:'400px'}, ml:{xs:'auto',sm:'110px'},borderRadius: '12px',
      left:{xs:'10px'},
      right:{xs:'10px'},  
      position:{ xs:'absolute',sm:'relative'},
        zIndex: 1000,
        top:'10px'}}
    >
      <InputBase
        sx={{ ml: 1, flex: 1,backgroundColor:'#ffffff' }}
        placeholder="Search near by bathroom"
        inputProps={{ 'aria-label': 'search near by bathrooms' }}
      />
      <IconButton type="button" sx={{ p: '10px' ,backgroundColor:"#ffffff" }} aria-label="search">
        <SearchIcon />
      </IconButton>
      <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical" />
      <IconButton color="primary" sx={{ p: '10px' ,backgroundColor:"#ffffff"}} aria-label="directions">
        <DirectionsIcon />
      </IconButton>
    </Paper>
  );
}
