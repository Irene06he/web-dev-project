import {Link} from 'react-router-dom'
import '../styles/Navbar.css'
import BathroomIcon from '../asset/bathroomIcon.png'


export default function Navbar(){
    return(
        <div class="navbar">
            <div class = "links">
            <Link to = "/" class="links-css">
                 <img src= {BathroomIcon} alt ="" />
                NYC Restroom Locator
            </Link>
                <div class = "account-links">
                <Link to = "/login" class ="links-css">Login </Link>
                <Link to = "/signup" class="links-css">Sign Up </Link> 
                </div>
            </div>
        </div>
    )
}