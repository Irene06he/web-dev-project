import '../styles/Sidebar.css'
import {Link} from 'react-router-dom'
import Icon from '../asset/saved.png'
import FilterIcon from '../asset/filterIcon.png'
import RecentIcon from '../asset/recentIcon.png'
import FilterMenu from '../component/FilterMenu'
import AddCircleIcon from '@mui/icons-material/AddCircle';
import MapIcon from '@mui/icons-material/Map';
import AddLocationCard from '../component/AddLocationCard'
import { useLocation } from 'react-router-dom'

export default function SideBar({openFilter, setOpenFilter,openCard,setOpenCard,isLoggedIn}){

    // only pop up on main page
    const location = useLocation();
    const isMainPage  = location.pathname === '/';
    const handleFilter =() =>{
        if(!isMainPage) return;
        setOpenFilter(true);
    }

    const handleForm = () =>{
        if(!isMainPage)return;
        setOpenCard(true);
    }

    return(
        <div>
        <aside class = "side-bar">
            <div class ="menu">

                 <Link to = "/" class="icon">
                    <MapIcon  sx={{width:"30px", height:"30px", padding:"10px"}}/>
                </Link>

                <AddCircleIcon 
                    onClick={handleForm} 
                    sx={{
                        width:"20px", 
                        height:"20px", 
                        padding:"10px" ,
                        '&:active':{
                             transform:'scale(0.95)'
                        },
                        }}
                />

                {isLoggedIn && (
                    <Link to ="/saved">
                        <img class="icon" src ={Icon} alt=""/>
                    </Link>
                )}

                <Link to = "/recent">
                    <img class="icon"src ={RecentIcon}alt="" />
                </Link>
                
                <img class="icon"src ={FilterIcon}alt=""  onClick={handleFilter}/>
            </div>
        </aside>

            
        <div>
                {
                   isMainPage && openFilter && 
                        <FilterMenu openFilter= {openFilter} setOpenFilter={setOpenFilter}/>
                }               
        </div>

   
                {
                    isMainPage && openCard && 
                        <AddLocationCard openCard= {openCard} setOpenCard={setOpenCard}/>
                }               

        </div>

    )
}
