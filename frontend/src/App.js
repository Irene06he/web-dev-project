//import logo from './logo.svg';
import './App.css';
import {BrowserRouter, Routes,Route} from 'react-router-dom'
import Navbar from './component/Navbar'
import SideBar from './component/Sidebar'
import MainPage from './pages/MainPage'
import LoginPage from './pages/LoginPage'
import SignUpPage from './pages/SignUpPage'
import SavedPage from './pages/SavedPage'
import FilterPage from './pages/FilterPage'
import NearByBathroom from './pages/NearByBathroomList'
import Map from './component/Map'

function App() {
  return (
    <>
    <BrowserRouter>
      <Navbar />

      <div style={{display: 'flex' , flexDirection: 'row' , width: '100%' , height: '100vh'}}>
        <SideBar/>
        <Map/>
      </div>

      <Routes>

      <Route path="/" element = {<MainPage />} />
      <Route path= "/login" element = {<LoginPage />} />
      <Route path= "/signup" element = {<SignUpPage />} />
      <Route path = "saved" element = {<SavedPage />} />
      <Route path = "filter" element = {<FilterPage />} />
      <Route path = "near-by-bathroom" element = {<NearByBathroom />} />
      
      </Routes>

    </BrowserRouter>
    </>
  )

}

export default App;
