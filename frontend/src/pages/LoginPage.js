import {useState} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import HighlightOffIcon from '@mui/icons-material/HighlightOff'
import pinLogo from '../asset/bathroomIcon.png'
import '../styles/Auth.css'

export default function LoginPage({setUser}){

    const navigate = useNavigate()
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')

    async function handleSubmit(e){
        e.preventDefault()

        try {
            const res = await fetch('/api/auth/login', {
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

                {message && <p className="auth-error">{message}</p>}

                <button className="auth-button" type="submit">Login</button>
            </form>

            <Link className="auth-link" to="/signup">Don't have an account?</Link>
        </div>
    )
}
