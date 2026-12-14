import {useState} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import HighlightOffIcon from '@mui/icons-material/HighlightOff'
import pinLogo from '../asset/bathroomIcon.png'
import '../styles/Auth.css'
import API_URL from '../api'

export default function SignUpPage({setUser}){

    const navigate = useNavigate()
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')

    async function handleSubmit(e){
        e.preventDefault()

        try {
            const res = await fetch(`${API_URL}/api/auth/signup`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({username, password})
            })
            const data = await res.json()

            if (res.ok) {
                setUser(data.user)
                navigate('/')
            } else {
                setMessage(data.error)
            }
        } catch {
            setMessage('Could not reach the server.')
        }
    }

    return(
        <div className="auth-page">
            <div className="auth-card">

                <div className="auth-brand">
                    <img src={pinLogo} alt=""/>
                    <p className="auth-brand-name">RestroomLocatorNYC</p>
                </div>

                <div className="auth-panel">
                    <h1>Sign Up</h1>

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

                        {message && <p className="auth-error">{message}</p>}

                        <button className="auth-button" type="submit">Sign up</button>
                    </form>

                    <Link className="auth-link" to="/login">Already have an account?</Link>
                </div>

            </div>
        </div>
    )
}
