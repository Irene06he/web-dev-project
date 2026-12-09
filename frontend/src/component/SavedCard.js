import '../styles/MainPage.css'
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Rating from '@mui/material/Rating';
import StarIcon from '@mui/icons-material/Star';


function SavedCard({bathroom}) {
    const value = 3.5
    return (
        <div class="saved-container">
            <div class="card-container">
                <div class="card-img">
                    <img src="https://images.squarespace-cdn.com/content/v1/55caba03e4b0afcfe43408ad/1630515193867-8D76336P2MANTP3JK1DR/Monica-Francis-Best-NYC-Restaurants-La-Mercerie.jpg" alt="" />
                </div>
                <div class="card-content">

                    <div class="card-header">
                        <h3>{bathroom.facility_name}</h3>

                        <Rating
                            name="text-feedback"
                            value={value}
                            readOnly
                            precision={0.5}
                            emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
                        />
                    </div>

                    {/* need to figure out how to convert coords into an address to input in here */}
<<<<<<< HEAD
                    <div class = "card-details">   
                    <p>Address:{bathroom.address}</p>
                    <p>Women's:</p>
                    <p>Men's:</p>
                    <p>Accesible:</p>
                    <p>Consumer Only: {bathroom.consumer_only}</p>
                    <p>Code Needed:</p>
=======
                    <div class="card-details">
                        <p>{bathroom.address}</p>
                        <p>Consumer Only: {bathroom.consumer_only}</p>
>>>>>>> origin/main
                    </div>

                </div>
            </div>
            <div>
                <Stack class="saved-btn" direction="row" spacing={2}>
                    <Button variant="contained" sx={{ backgroundColor: '#6750A4', borderRadius: 4, fontSize: '8px' }}>Review</Button>
                    <Button variant="contained" sx={{ backgroundColor: '#6750A4', borderRadius: 4, fontSize: '8px' }}>Saved</Button>
                    <Button variant="contained" sx={{ backgroundColor: '#6750A4', borderRadius: 4, fontSize: '8px' }}>See More Information</Button>
                </Stack>
            </div>

        </div>
    );
}

export default SavedCard;