import {useState} from 'react'
import {Link} from 'react-router-dom'
import HighlightOffIcon from '@mui/icons-material/HighlightOff'
import pinLogo from '../asset/bathroomIcon.png'
import '../styles/Auth.css'

export default function SignUpPage(){

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    function handleSubmit(e){
        e.preventDefault()
        console.log('sign up:', username)   // backend call goes here later
    }

    return(
        <div className="auth-page">
            <h1>Sign Up</h1>
            <h2>RestroomLocatorNYC</h2>
            <img src={pinLogo} alt=""/>

            <form className="auth-form" onSubmit={handleSubmit}>

                <p className="auth-text">Please enter a username.</p>
                <label className="auth-field">
                    Username
                    <input type="text" placeholder="username" minLength={3} required
                        value={username} onChange={(e)=>setUsername(e.target.value)}/>
                    {username && <HighlightOffIcon className="auth-clear" fontSize="small" onClick={()=>setUsername('')}/>}
                </label>

                <p className="auth-text">Please enter a password.</p>
                <label className="auth-field">
                    Password
                    <input type="password" placeholder="password" minLength={6} required
                        value={password} onChange={(e)=>setPassword(e.target.value)}/>
                    {password && <HighlightOffIcon className="auth-clear" fontSize="small" onClick={()=>setPassword('')}/>}
                </label>
                <p className="auth-helper">at least 6 characters long.</p>

                <button className="auth-button" type="submit">Sign up</button>
            </form>

            <Link className="auth-link" to="/login">Already have an account?</Link>
        </div>
    )
}
