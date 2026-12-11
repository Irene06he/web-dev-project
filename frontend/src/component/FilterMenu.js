import Checkbox from '@mui/material/Checkbox';
import '../styles/MainPage.css'
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { useState } from 'react';

export default function FilterMenu({ openFilter, setOpenFilter }) {
    const handleCancel = () => {
        setOpenFilter(false)
    }
    const handleClearAll = () => {
        setFilterData(defaultFilters);
    }
    const defaultFilters = {
        open: false,
        functional: false,
        verified: false,
        noCode: false,
        noPurchase: false,
        noMembership: false,
        wheelChair: false,
        babyStation: false,
        seperateGender: false,
        allGender: false,
        singleRoom: false,
        rating4Up: false,
        rating3Up: false
    }
    const [filterData, setFilterData] = useState(defaultFilters)
    const handleChange = (e) => {
        setFilterData({
            ...filterData,
            [e.target.name]: e.target.checked,
        });
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Filters Data:", filterData);
        alert("Form submitted successfully!");

    }
    return (
        <div class="filter-container">
            <h1>Filters</h1>
            <form onSubmit={handleSubmit} style={{ display: 'contents' }}>
                <div class="main-container">

                    <div class="sub-container">
                        <h3>Availability</h3>
                        <div class="checkbox-container">
                            <p>Currently Open</p> <Checkbox name="open" checked={filterData.open} onChange={handleChange} sx={{ '&.MuiCheckbox-root': { color: '#6750A4' } }} />
                        </div>
                        <div class="checkbox-container">
                            <p>Reported functional</p> <Checkbox name="functional" checked={filterData.functional} onChange={handleChange} sx={{ '&.MuiCheckbox-root': { color: '#6750A4' } }} />
                        </div>
                        <div class="checkbox-container">
                            <p>Recently verified</p> <Checkbox name="verified" checked={filterData.verified} onChange={handleChange} sx={{ '&.MuiCheckbox-root': { color: '#6750A4' } }} />
                        </div>
                    </div>

                    <div class="sub-container">
                        <h3>Access requirements</h3>
                        <div class="checkbox-container">
                            <p>No code required</p> <Checkbox name="noCode" checked={filterData.noCode} onChange={handleChange} sx={{ '&.MuiCheckbox-root': { color: '#6750A4' } }} />
                        </div>
                        <div class="checkbox-container">
                            <p>No purchase required</p> <Checkbox name="noPurchase" checked={filterData.noPurchase} onChange={handleChange} sx={{ '&.MuiCheckbox-root': { color: '#6750A4' } }} />
                        </div>
                        <div class="checkbox-container">
                            <p>No membership required</p> <Checkbox name="noMembership" checked={filterData.noMembership} onChange={handleChange} sx={{ '&.MuiCheckbox-root': { color: '#6750A4' } }} />
                        </div>
                    </div>

                    <div class="sub-container">
                        <h3>Acessibility</h3>
                        <div class="checkbox-container">
                            <p>WheelChair accessible</p> <Checkbox name="wheelChair" checked={filterData.wheelChair} onChange={handleChange} sx={{ '&.MuiCheckbox-root': { color: '#6750A4' } }} />
                        </div>
                        <div class="checkbox-container">
                            <p>Baby changing station</p> <Checkbox name="babyStation" checked={filterData.babyStation} onChange={handleChange} sx={{ '&.MuiCheckbox-root': { color: '#6750A4' } }} />
                        </div>
                    </div>

                    <div class="sub-container">
                        <h3>Facilities</h3>
                        <div class="checkbox-container">
                            <p>Separate gender facilities</p> <Checkbox name="seperateGender" checked={filterData.seperateGender} onChange={handleChange} sx={{ '&.MuiCheckbox-root': { color: '#6750A4' } }} />
                        </div>
                        <div class="checkbox-container">
                            <p>All gender / unisex restroom </p> <Checkbox name="allGender" checked={filterData.allGender} onChange={handleChange} sx={{ '&.MuiCheckbox-root': { color: '#6750A4' } }} />
                        </div>
                        <div class="checkbox-container">
                            <p>Single-occupancy restroom</p> <Checkbox name="singleRoom" checked={filterData.singleRoom} onChange={handleChange} sx={{ '&.MuiCheckbox-root': { color: '#6750A4' } }} />
                        </div>
                    </div>

                    <div class="sub-container">
                        <h3>Rating</h3>
                        <div class="checkbox-container">
                            <p>4+ star rating</p> <Checkbox name="rating4Up" checked={filterData.rating4Up} onChange={handleChange} sx={{ '&.MuiCheckbox-root': { color: '#6750A4' } }} />
                        </div>
                        <div class="checkbox-container">
                            <p>3+ star rating</p> <Checkbox name="rating3Up" checked={filterData.rating3Up} onChange={handleChange} sx={{ '&.MuiCheckbox-root': { color: '#6750A4' } }} />
                        </div>
                    </div>

                </div>
                <Stack class="btn-stack" direction="row" spacing={2}>
                    <Button onClick={handleCancel} variant="contained" sx={{ backgroundColor: '#6750A4', borderRadius: 4, fontSize: '10px' }}>Cancel</Button>
                    <Button onClick={handleClearAll} variant="contained" sx={{ backgroundColor: '#6750A4', borderRadius: 4, fontSize: '10px' }}>Clear All</Button>
                    <Button type="submit" variant="contained" sx={{ backgroundColor: '#6750A4', borderRadius: 4, fontSize: '10px' }}>Apply</Button>
                </Stack>
            </form>
        </div>
    )
}