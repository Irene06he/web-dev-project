import {Link} from 'react-router-dom'
import '../styles/Navbar.css'
import BathroomIcon from '../asset/bathroomIcon.png'


export default function Navbar({user, setUser, isLoggedIn}){

    async function handleLogout(){
        await fetch('/api/auth/logout', {method: 'POST'})
        setUser(null)
    }

    return(
        <div class="navbar">
            <div class = "links">
            <Link to = "/" class="links-css">
                 <img src= {BathroomIcon} alt ="" />
                NYC Restroom Locator
            </Link>
                <div class = "account-links">
                {isLoggedIn ? (
                    <>
                    <span>Hi, {user.username}</span>
                    <Link to = "/" class="links-css" onClick={handleLogout}>Log out </Link>
                    </>
                ) : (
                    <>
                    <Link to = "/login" class ="links-css">Login </Link>
                    <Link to = "/signup" class="links-css">Sign Up </Link>
                    </>
                )}
                </div>
            </div>
        </div>
    )
}
