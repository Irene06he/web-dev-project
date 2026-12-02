import '../styles/Sidebar.css'
import {Link} from 'react-router-dom'
import MenuIcon from '../asset/menuIcon.png'
import NavIcon from '../asset/nav.png'
import Icon from '../asset/saved.png'
import FilterIcon from '../asset/filterIcon.png'
import RecentIcon from '../asset/recentIcon.png'
import {useState} from 'react'
import FilterMenu from '../component/FilterMenu'
import AddCircleIcon from '@mui/icons-material/AddCircle';
import MapIcon from '@mui/icons-material/Map';

export default function SideBar({openFilter, setOpenFilter}){
    

    return(
        <div>
        <aside class = "side-bar">
            <div class ="menu">

                <img class="menu-icon" src={MenuIcon} alt=""/>
                <img class="nav-icon" src={NavIcon} alt=""/>
                <AddCircleIcon sx={{width:"20px", height:"20px", padding:"10px"}}/>

                <Link to ="/saved">
                    <img class="icon" src ={Icon} alt=""/>
                </Link>
                <Link to = "/">
                    <img class="icon"src ={RecentIcon}alt="" />
                </Link>
                <Link to="/filter">
                    <img class="icon"src ={FilterIcon}alt=""  onClick={()=>setOpenFilter(true)}/>
                </Link>
                 <Link to = "/">
                    <MapIcon />
                </Link>
            </div>
        </aside>

            
        <div>
                {
                    openFilter && 
                        <FilterMenu openFilter= {openFilter} setOpenFilter={setOpenFilter}/>
                }               
        </div>
        </div>

    )
}