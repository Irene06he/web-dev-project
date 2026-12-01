import '../styles/Sidebar.css'
import {Link} from 'react-router-dom'
import MenuIcon from '../asset/menuIcon.png'
import NavIcon from '../asset/nav.png'
import Icon from '../asset/saved.png'
import FilterIcon from '../asset/filterIcon.png'
import RecentIcon from '../asset/recentIcon.png'
import AddIcon from '../asset/addIcon.png'
import MapIcon from '../asset/mapIcon.png'
import {useState} from 'react'

export default function SideBar(){
    const [openMenu, setOpenMenu] = useState(false);

    return(
        <div class = "side-bar">
            <div class ="menu">

                <img class="menu-icon" src={MenuIcon}/>
                <img class="nav-icon" src={NavIcon} />
                <img class="add-icon" src = {AddIcon} />

                <Link to ="/saved">
                    <img class="icon" src ={Icon}/>
                </Link>
                <Link to = "/">
                    <img class="icon"src ={RecentIcon} />
                </Link>
                <Link to="/filter">
                    <img class="icon"src ={FilterIcon} />
                </Link>
                 <Link to = "/">
                    <img class="map-icon" src ={MapIcon} />
                </Link>               

            </div>
        </div>

    )
}