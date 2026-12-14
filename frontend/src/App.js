import './App.css';
import {BrowserRouter, Routes,Route, Navigate} from 'react-router-dom'
import Navbar from './component/Navbar'
import SideBar from './component/Sidebar'
import MainPage from './pages/MainPage'
import LoginPage from './pages/LoginPage'
import SignUpPage from './pages/SignUpPage'
import SavedPage from './pages/SavedPage'
import {useState, useEffect} from 'react'
import ReviewPage from './pages/ReviewPage'
import RecentPage from './pages/RecentPage'
import API_URL from './api';

function App() {
  //open pop-up filter
  const [openFilter, setOpenFilter] = useState(false);
  //open pop-up add-bathroom form
  const [openCard, setOpenCard] = useState(false);
  const [user, setUser] = useState(null);
  const [checked, setChecked] = useState(false);   

      const [searchTerm, setSearchTerm] = useState('');
  const isLoggedIn = user !== null;

  // when the page loads, ask the server if we are still logged in
  useEffect(() => {
    fetch(`${API_URL}/api/auth/me`)
      .then((res) => res.ok ? res.json() : null)
      .then((data) => data && setUser(data.user))
      .catch(() => {})
      .finally(() => setChecked(true))
  }, [])

  if (!checked) return null

  return (
    <>
    <BrowserRouter>

      <Navbar user={user} setUser={setUser} isLoggedIn={isLoggedIn} />
      <SideBar openFilter= {openFilter} setOpenFilter={setOpenFilter} openCard={openCard} setOpenCard={setOpenCard} isLoggedIn={isLoggedIn}/>



      <Routes>

      <Route path="/" element = {<MainPage searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>} />
      <Route path= "/login" element = {<LoginPage setUser={setUser} />} />
      <Route patFh= "/signup" element = {<SignUpPage setUser={setUser} />} />
      <Route path = "/saved" element = {isLoggedIn ? <SavedPage /> : <Navigate to="/login" />} />
      <Route path = "/review" element = {<ReviewPage isLoggedIn={isLoggedIn} user={user}/>} />
      <Route path ="/recent" element ={<RecentPage />} />
      
      </Routes>

    </BrowserRouter>
    </>
  )

}

export default App;
