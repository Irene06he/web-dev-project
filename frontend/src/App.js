import './App.css';
import {BrowserRouter, Routes,Route} from 'react-router-dom'
import Navbar from './component/Navbar'
import SideBar from './component/Sidebar'
import MainPage from './pages/MainPage'
import LoginPage from './pages/LoginPage'
import SignUpPage from './pages/SignUpPage'
import SavedPage from './pages/SavedPage'
import NearByBathroom from './pages/NearByBathroomList'
import {useState, useEffect} from 'react'

function App() {
  const [openFilter, setOpenFilter] = useState(false);
  const [openCard, setOpenCard] = useState(false);
  const [user, setUser] = useState(null);

  // when the page loads, ask the server if we are still logged in
  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.ok ? res.json() : null)
      .then((data) => data && setUser(data.user))
      .catch(() => {})
  }, [])

  return (
    <>
    <BrowserRouter>

      <Navbar user={user} setUser={setUser} />
      <SideBar openFilter= {openFilter} setOpenFilter={setOpenFilter} openCard={openCard} setOpenCard={setOpenCard}/>



      <Routes>

      <Route path="/" element = {<MainPage />} />
      <Route path= "/login" element = {<LoginPage setUser={setUser} />} />
      <Route path= "/signup" element = {<SignUpPage setUser={setUser} />} />
      <Route path = "saved" element = {<SavedPage />} />
      <Route path = "near-by-bathroom" element = {<NearByBathroom />} />
      
      </Routes>

    </BrowserRouter>
    </>
  )

}

export default App;
