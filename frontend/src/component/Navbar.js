import {Link} from 'react-router-dom'
import '../styles/Navbar.css'

export default function Navbar(){
    return(
        <div class="navbar">
            <div class = "links">
            <Link to = "/" class="links-css">NYC Restroom Locator</Link>
                <div class = "account-links">
                <Link to = "/login" class ="links-css">Login </Link>
                <Link to = "/signup" class="links-css">Sign Up </Link> 
                </div>
            </div>
        </div>
    )
}