import Checkbox from '@mui/material/Checkbox';
import '../styles/MainPage.css'
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import {useNavigate} from 'react-router-dom'

export default function FilterMenu({openFilter, setOpenFilter}) { 

    const navigate = useNavigate();

    const cancel = () =>{
        setOpenFilter(false)
    }

    return(
        <div class = "filter-container">
            <h1>Filters</h1>

            <div class = "main-container">
            <div class = "sub-container">
                <h3>Availability</h3> 
                <div class = "checkbox-container">
                    <p>Currently Open</p> <Checkbox sx={{'&.MuiCheckbox-root':{color:'#6750A4'}}}/>
                </div>
                <div class = "checkbox-container">
                    <p>Reported functional</p> <Checkbox sx={{'&.MuiCheckbox-root':{color:'#6750A4'}}}/>
                </div>
                <div class = "checkbox-container">
                    <p>Recently verified</p> <Checkbox sx={{'&.MuiCheckbox-root':{color:'#6750A4'}}}/>
                </div>
            </div>

            <div class = "sub-container">
                <h3>Access requirements</h3> 
                <div class = "checkbox-container">
                    <p>No code required</p> <Checkbox sx={{'&.MuiCheckbox-root':{color:'#6750A4'}}}/>
                </div>
                <div class = "checkbox-container">
                    <p>No purchase required</p> <Checkbox sx={{'&.MuiCheckbox-root':{color:'#6750A4'}}}/>
                </div>
                <div class = "checkbox-container">
                    <p>No membership required</p> <Checkbox sx={{'&.MuiCheckbox-root':{color:'#6750A4'}}}/>
                </div>
            </div>

            <div class = "sub-container">
                <h3>Acessibility</h3> 
                <div class = "checkbox-container">
                    <p>WheelChair accessible</p> <Checkbox sx={{'&.MuiCheckbox-root':{color:'#6750A4'}}}/>
                </div>
                <div class = "checkbox-container">
                    <p>Baby changing station</p> <Checkbox sx={{'&.MuiCheckbox-root':{color:'#6750A4'}}}/>
                </div>
            </div>

            <div class = "sub-container">
                <h3>Facilities</h3> 
                <div class = "checkbox-container">
                    <p>Separate gender facilities</p> <Checkbox sx={{'&.MuiCheckbox-root':{color:'#6750A4'}}}/>
                </div>
                <div class = "checkbox-container">
                    <p>All gender / unisex restroom </p> <Checkbox sx={{'&.MuiCheckbox-root':{color:'#6750A4'}}}/>
                </div>
                <div class = "checkbox-container">
                    <p>Single-occupancy restroom</p> <Checkbox sx={{'&.MuiCheckbox-root':{color:'#6750A4'}}}/>
                </div>
            </div>

            <div class = "sub-container">
                <h3>Rating</h3> 
                <div class = "checkbox-container">
                    <p>4+ star rating</p> <Checkbox sx={{'&.MuiCheckbox-root':{color:'#6750A4'}}}/>
                </div>
                <div class = "checkbox-container">
                    <p>3+ star rating</p> <Checkbox sx={{'&.MuiCheckbox-root':{color:'#6750A4'}}}/>
                </div>
            </div>
           
            </div>
                <Stack class = "btn-stack" direction="row" spacing={2}>
                <Button onClick={cancel}variant="contained" sx={{backgroundColor:'#6750A4', borderRadius:4, fontSize:'10px'}}>Cancel</Button>
                <Button variant="contained" sx={{backgroundColor:'#6750A4',borderRadius:4,fontSize:'10px'}}>Clear All</Button>
                <Button variant="contained" sx={{backgroundColor:'#6750A4',borderRadius:4,fontSize:'10px'}}>Apply</Button>
                </Stack>
        </div>
    )
}