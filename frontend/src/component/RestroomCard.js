import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import {useState} from 'react'
import Chip from '@mui/material/Chip';
import '../styles/MainPage.css'
import Divider from '@mui/material/Divider';
import Rating from '@mui/material/Rating';
import StarIcon from '@mui/icons-material/Star';
import ReviewSection from '../component/ReviewSection'

export default function RestroomCard({isLoggedIn,user}) {
  //for open sections
  const [openReview, setOpenReview] = useState(false);
  const [seeMoreInformation, setSeeMoreInformation] = useState(false);


  const [comments, setComments] = useState([]);
  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState("");
  const [review, setReview] = useState("");
  const [tags, setTags] = useState([]);

  return (
        <Card sx={{ 
            maxWidth: 345,
            borderRadius:5,
            marginLeft:{
              sm:'110px',
            },
            marginTop:'5px',
            }}>
      <CardHeader
        title="title"
        subheader="subheader"
      />
      <CardMedia
        component="img"
        height="194"
        image=""
        alt=""
      />
      <CardContent sx={{overflowY:'auto'}}>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Address: 
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
             Functional: 
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
             Accessibility: 
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
             Hours: 
        </Typography>

      {
        seeMoreInformation && (
          <div class="bathroom-tags"> 
         <Typography variant="body2" sx={{ color: 'text.secondary' }}> Tags:</Typography>
            <Stack direction="row" spacing={1}>
              <Chip label="Clean" variant="outlined" sx={{color:'white',backgroundColor:'#6750A4',borderRadius:4,fontSize:'8px'}} />
              <Chip label="Functional" variant="outlined" sx={{color:'white',backgroundColor:'#6750A4',borderRadius:4,fontSize:'8px'}} />
            </Stack>    
          </div>
        )
      }
      <CardActions disableSpacing>

      <Stack direction="row" spacing={2} sx={{marginTop:'10px'}}>
        <Button onClick={()=>setOpenReview(true)}variant="contained" sx={{backgroundColor:'#6750A4', borderRadius:4,fontSize:'8px'}}>Review</Button>
        <Button variant="contained" sx={{backgroundColor:'#6750A4',borderRadius:4,fontSize:'8px'}}>Save</Button>
        <Button onClick = {() => setSeeMoreInformation(true)}variant="contained" sx={{backgroundColor:'#6750A4',borderRadius:4,fontSize:'8px'}}>See More Information</Button>
      </Stack> 

      </CardActions>

      {
        (isLoggedIn && openReview ) ? (

          <ReviewSection 
            user={user}
            title = {title}
            setTitle={setTitle}
            review={review}
            setReview={setReview}
            rating={rating}
            setRating={setRating}
            tags={tags}
            setTags={setTags}
            comments={comments}
            setComments={setComments}
            openReview={openReview}
            setOpenReview={setOpenReview}
              />
        ):(
          <div>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Would you like to share your experenice? You need an account. If you already logged in, just click review!
            </Typography>
          </div>
        )
      }

      {
        seeMoreInformation &&(
          /**comments list */
          <div class = "review-comments">
             <Typography variant="body2" sx={{ marginTop:'10px',color: 'text.secondary' }}> Reviews:({comments.length})</Typography>
             <Divider sx={{marginBottom:'20px'}}/>

             {comments.map((item,index)=>(
              <div key={index}>
             <Typography variant="subtitle2" sx={{ color: 'text.primary', fontWeight:600 }}> {item.username}:</Typography>
              <Rating
                    name="text-feedback"
                    value={item.rating}
                    readOnly = {true}
                    precision={0.5}
                    emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
                  />
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>{item.title}</Typography>
             <Typography variant="body2" sx={{ color: 'text.secondary' }}>{item.review}</Typography>

             {tags.map((tag)=>(
                <Chip 
                  key={tag}
                  label={tag}
                  sx={{
                    backgroundColor: '#6750A4', 
                    color:'#ffffff', 
                    borderRadius:4,
                    fontSize:'8px',
                  }}
                  />
              ))}
             </div>
             ))}
          </div>
        )
      }


      </CardContent>

    </Card>
  );
}
