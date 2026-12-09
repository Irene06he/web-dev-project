import '../styles/Sidebar.css'
import {Link} from 'react-router-dom'
import Icon from '../asset/saved.png'
import FilterIcon from '../asset/filterIcon.png'
import RecentIcon from '../asset/recentIcon.png'
import {useState} from 'react'
import FilterMenu from '../component/FilterMenu'
import AddCircleIcon from '@mui/icons-material/AddCircle';
import MapIcon from '@mui/icons-material/Map';
import AddLocationCard from '../component/AddLocationCard'

export default function SideBar({openFilter, setOpenFilter,openCard,setOpenCard,isLoggedIn}){
    

    return(
        <div>
        <aside class = "side-bar">
            <div class ="menu">

                 <Link to = "/">
                    <MapIcon  sx={{width:"30px", height:"30px", padding:"10px"}}/>
                </Link>

                <AddCircleIcon onClick={()=>setOpenCard(true)} sx={{width:"20px", height:"20px", padding:"10px"}}/>

                {isLoggedIn && (
                    <Link to ="/saved">
                        <img class="icon" src ={Icon} alt=""/>
                    </Link>
                )}
                <Link to = "/">
                    <img class="icon"src ={RecentIcon}alt="" />
                </Link>
                    <img class="icon"src ={FilterIcon}alt=""  onClick={()=>setOpenFilter(true)}/>
            </div>
        </aside>

            
        <div>
                {
                    openFilter && 
                        <FilterMenu openFilter= {openFilter} setOpenFilter={setOpenFilter}/>
                }               
        </div>

   
                {
                    openCard && 
                        <AddLocationCard openCard= {openCard} setOpenCard={setOpenCard}/>
                }               

        </div>

    )
}
