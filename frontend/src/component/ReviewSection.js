import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import '../styles/MainPage.css'
import Rating from '@mui/material/Rating';
import StarIcon from '@mui/icons-material/Star';

export default function ReviewSection({user,title,setTitle, review,setReview, rating, setRating, tags,setTags, comments,setComments,openReview,setOpenReview }){
      const availableTags= ["Clean","Dirty","Functional","Disfunctional"]

    const handleTags=(tag) =>{
        setTags(prev =>
          prev.includes(tag)
          ?prev.filter(item => item!== tag)
          :[...prev,tag]
        )
      }
    
      const handleSubmit = () =>{
        if(!review.trim()) return;
        if(!rating.trim())return;
        if(!title.trim()) return;
    
        const newComment= {
            username:user.username,
            rating: rating,
            title:title,
            review:review,
            tag:tags
        };
    
        setComments(
          prev=>[prev,newComment]
        );
      };
    return(
          <>
          <Box class="comment-sections" sx={{display:'flex', flexDirection:'column',gap:2}} >
            <Typography
                 variant="body2"
                 sx={{ color: 'text.secondary' }}>How was your experience?</Typography>
            <Rating
                name="text-feedback"
                value={rating}
                onChange={(e)=>setRating(e.target.value)}
                readOnly = {false}
                precision={0.5}
                emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
            />
            <Typography
                 variant="body2"
                 sx={{ color: 'text.secondary' }}>What describes the restroom conditions?</Typography>
            <Stack direction="row" spacing={1}>
              {availableTags.map((tag) => (
                <Chip
                  key={tag}
                  label={tag}
                  clickable 
                  onClick={()=>handleTags(tag)}
                  sx = {{
                    backgroundColor: tags.includes(tag) ? '#6750A4':'transparent', 
                    color:tags.includes(tag) ? '#ffffff':'#000000', 
                    borderRadius:4,
                    fontSize:'8px',
                    border:'1px solid #6750A4'
                  }}
                />
                      ))}
              </Stack>
                        <Typography
                 variant="body2"
                 sx={{ color: 'text.secondary' }}>Tell us more about this place</Typography>              
            <TextField 
              placeholder="Title"
              label="Title"
              size="small"
              fullWidth
              value={title}
              onChange={(e)=>setTitle(e.target.value)}
                            sx={{
                '&.MuiInputBase-root':{
                  height:5,
                  borderRadius:'5px',
                }}}
              />

          <TextField 
              placeholder="Share your experenice..."
              multiline
              value={review}
              onChange={(e)=>setReview(e.target.value)}
              rows={3}
              minRows={1}
              maxRows={10}
              fullWidth
              sx={{
                '&.MuiInputBase-root':{
                  height:20,
                  borderRadius:'5px',
                  alighItems:'flex-start',
                } 
              }}
              />
              <Box sx={{display:'flex',justifyContent:'flex-end'}}>
            <Stack direction="row" spacing={2}>
            <Button onClick = {()=>setOpenReview(false)} variant="outtained" sx={{backgroundColor:'#6750A4', color:'#ffffff', borderRadius:4,fontSize:'8px'}}>Cancel</Button>           
            <Button onClick = {handleSubmit} variant="outtained" sx={{backgroundColor:'#6750A4', color:'#ffffff', borderRadius:4,fontSize:'8px'}}>Comment</Button>
            </Stack >
            </Box>
            
          </Box>
            <Typography variant="body2" sx={{ color: 'text.secondary',marginTop:'10px' }}>
              If you want to see more reviews, please click see more information. 
              </Typography>
            </>
    )
}