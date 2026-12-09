import './App.css';
import {BrowserRouter, Routes,Route} from 'react-router-dom'
import Navbar from './component/Navbar'
import SideBar from './component/Sidebar'
import MainPage from './pages/MainPage'
import LoginPage from './pages/LoginPage'
import SignUpPage from './pages/SignUpPage'
import SavedPage from './pages/SavedPage'
import {useState} from 'react'
import ReviewPage from './pages/ReviewPage'
import RecentPage from './pages/RecentPage'

function App() {
  //open pop-up filter
  const [openFilter, setOpenFilter] = useState(false);
  //open pop-up add-bathroom form
  const [openCard, setOpenCard] = useState(false);

  return (
    <>
    <BrowserRouter>

      <Navbar />
      <SideBar 
          openFilter= {openFilter} 
          setOpenFilter={setOpenFilter} 
          openCard={openCard} 
          setOpenCard={setOpenCard}
      
      />



      <Routes>

      <Route path="/" element = {<MainPage />} />
      <Route path= "/login" element = {<LoginPage />} />
      <Route path= "/signup" element = {<SignUpPage />} />
      <Route 
        path = "/saved" 
        element = {<SavedPage/>} />
      <Route path = "/recent" element={<RecentPage />} />
      <Route path = "/review" element = {<ReviewPage />} />
      
      </Routes>

    </BrowserRouter>
    </>
  )

}

export default App;
