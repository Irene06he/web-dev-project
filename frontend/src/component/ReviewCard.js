import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

//import bathrooms from '../data/restrooms.json';

export default function ReviewCard(br) {

  return (
    <Card sx={{ maxWidth: 345, marginLeft: '110px' }}>
      <CardHeader
        title="name"
        subheader="subhead"
      />
      <CardMedia
        component="img"
        height="194"
        image=""
        alt=""
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Address:103 Prince St New York NY 10012
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Functional: {br.status}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Customer Only: No
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Is a code needed: No
        </Typography>

      </CardContent>
      <CardActions disableSpacing>
        <Stack direction="row" spacing={2}>
          <Button variant="contained" sx={{ backgroundColor: '#6750A4', borderRadius: 4, fontSize: '8px' }}>Review</Button>
          <Button variant="contained" sx={{ backgroundColor: '#6750A4', borderRadius: 4, fontSize: '8px' }}>Save</Button>
          <Button variant="contained" sx={{ backgroundColor: '#6750A4', borderRadius: 4, fontSize: '8px' }}>See More Information</Button>
        </Stack>
      </CardActions>

    </Card>
  );
}