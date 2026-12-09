import './App.css';
import {BrowserRouter, Routes,Route, Navigate} from 'react-router-dom'
import Navbar from './component/Navbar'
import SideBar from './component/Sidebar'
import MainPage from './pages/MainPage'
import LoginPage from './pages/LoginPage'
import SignUpPage from './pages/SignUpPage'
import SavedPage from './pages/SavedPage'
<<<<<<< HEAD
import {useState} from 'react'
import ReviewPage from './pages/ReviewPage'
import RecentPage from './pages/RecentPage'
=======
import NearByBathroom from './pages/NearByBathroomList'
import {useState, useEffect} from 'react'
>>>>>>> origin/main

function App() {
  //open pop-up filter
  const [openFilter, setOpenFilter] = useState(false);
  //open pop-up add-bathroom form
  const [openCard, setOpenCard] = useState(false);
  const [user, setUser] = useState(null);
  const [checked, setChecked] = useState(false);   

  const isLoggedIn = user !== null;

  // when the page loads, ask the server if we are still logged in
  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.ok ? res.json() : null)
      .then((data) => data && setUser(data.user))
      .catch(() => {})
      .finally(() => setChecked(true))
  }, [])

  if (!checked) return null

  return (
    <>
    <BrowserRouter>

<<<<<<< HEAD
      <Navbar />
      <SideBar 
          openFilter= {openFilter} 
          setOpenFilter={setOpenFilter} 
          openCard={openCard} 
          setOpenCard={setOpenCard}
      
      />
=======
      <Navbar user={user} setUser={setUser} isLoggedIn={isLoggedIn} />
      <SideBar openFilter= {openFilter} setOpenFilter={setOpenFilter} openCard={openCard} setOpenCard={setOpenCard} isLoggedIn={isLoggedIn}/>
>>>>>>> origin/main



      <Routes>

      <Route path="/" element = {<MainPage />} />
<<<<<<< HEAD
      <Route path= "/login" element = {<LoginPage />} />
      <Route path= "/signup" element = {<SignUpPage />} />
      <Route 
        path = "/saved" 
        element = {<SavedPage/>} />
      <Route path = "/recent" element={<RecentPage />} />
      <Route path = "/review" element = {<ReviewPage />} />
=======
      <Route path= "/login" element = {<LoginPage setUser={setUser} />} />
      <Route path= "/signup" element = {<SignUpPage setUser={setUser} />} />
      <Route path = "saved" element = {isLoggedIn ? <SavedPage /> : <Navigate to="/login" />} />
      <Route path = "near-by-bathroom" element = {<NearByBathroom />} />
>>>>>>> origin/main
      
      </Routes>

    </BrowserRouter>
    </>
  )

}

export default App;
