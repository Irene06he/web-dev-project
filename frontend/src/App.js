import './App.css';
import {BrowserRouter, Routes,Route} from 'react-router-dom'
import Navbar from './component/Navbar'
import SideBar from './component/Sidebar'
import MainPage from './pages/MainPage'
import LoginPage from './pages/LoginPage'
import SignUpPage from './pages/SignUpPage'
import SavedPage from './pages/SavedPage'
import NearByBathroom from './pages/NearByBathroomList'
import Map from './component/Map'
import {useState} from 'react'

function App() {
  const [openFilter, setOpenFilter] = useState(false);

  return (
    <>
    <BrowserRouter>

      <Navbar />

      <div style={{display: 'flex' , flexDirection: 'row' , width: '100%' , height: '100vh'}}>
        <SideBar openFilter= {openFilter} setOpenFilter={setOpenFilter}/>
        <Map/>
      </div>

        {/**?   <Navbar />
          <SideBar openFilter= {openFilter} setOpenFilter={setOpenFilter}/>*/}

      <Routes>

      <Route path="/" element = {<MainPage />} />
      <Route path= "/login" element = {<LoginPage />} />
      <Route path= "/signup" element = {<SignUpPage />} />
      <Route path = "saved" element = {<SavedPage />} />
      <Route path = "near-by-bathroom" element = {<NearByBathroom />} />
      
      </Routes>

    </BrowserRouter>
    </>
  )

}

export default App;
