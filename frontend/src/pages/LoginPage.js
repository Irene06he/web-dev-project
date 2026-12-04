import {useState} from 'react'
import {Link} from 'react-router-dom'
import HighlightOffIcon from '@mui/icons-material/HighlightOff'
import pinLogo from '../asset/bathroomIcon.png'
import '../styles/Auth.css'

export default function LoginPage(){

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    function handleSubmit(e){
        e.preventDefault()
        console.log('login:', username)   // backend call goes here later
    }

    return(
        <div className="auth-page">
            <h1>RestroomLocatorNYC</h1>
            <img src={pinLogo} alt=""/>
            <h2>Login</h2>

            <form className="auth-form" onSubmit={handleSubmit}>

                <label className="auth-field">
                    Username
                    <input type="text" placeholder="username" required
                        value={username} onChange={(e)=>setUsername(e.target.value)}/>
                    {username && <HighlightOffIcon className="auth-clear" fontSize="small" onClick={()=>setUsername('')}/>}
                </label>

                <label className="auth-field">
                    Password
                    <input type="password" placeholder="password" required
                        value={password} onChange={(e)=>setPassword(e.target.value)}/>
                    {password && <HighlightOffIcon className="auth-clear" fontSize="small" onClick={()=>setPassword('')}/>}
                </label>

                <button className="auth-button" type="submit">Login</button>
            </form>

            <Link className="auth-link" to="/signup">Don't have an account?</Link>
        </div>
    )
}
