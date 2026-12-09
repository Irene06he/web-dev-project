import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

export default function RestroomCard({ bathroom }) {

  return (
    <Card sx={{ maxWidth: 345,borderRadius:5,marginLeft:'110px',marginTop:'5px' }}>
      <CardHeader
        title={bathroom.facility_name}
        subheader={bathroom.location_type}
      />
      <CardMedia
        component="img"
        height="194"
        image=""
        alt=""
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Address: {bathroom.address || "Unknown"}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
             Functional: {bathroom.status === "Operational" ? "Yes" : "No"}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
             Accessibility: {bathroom.accessibility || "Unknown"}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
             Hours: {bathroom.hours_of_operation || "Unknown"}
        </Typography>

      </CardContent>
      <CardActions disableSpacing>
    <Stack direction="row" spacing={2}>
      <Button variant="contained" sx={{backgroundColor:'#6750A4', borderRadius:4,fontSize:'8px'}}>Review</Button>
      <Button variant="contained" sx={{backgroundColor:'#6750A4',borderRadius:4,fontSize:'8px'}}>Save</Button>
      <Button variant="contained" sx={{backgroundColor:'#6750A4',borderRadius:4,fontSize:'8px'}}>See More Information</Button>
    </Stack>     
      </CardActions>

    </Card>
  );
}
