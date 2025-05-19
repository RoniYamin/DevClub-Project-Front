import { useState } from 'react'
import './App.css'


import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
//import MainNavigation from "./components/MainNavigation/MainNavigation"
import MainPage from "./pages/MainPage"
import AddEvent from "./pages/AddEvent"
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';


function App() {
  return (
    <>
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Router>
        <header> 
          {/* <MainNavigation/> */}
        </header>
        <main>
          <Routes>
            <Route path="/event" element={<AddEvent />} />
            <Route path="/" element={<MainPage />} />
            <Route path="*" element={<Navigate to="/" />} /> 
          </Routes>     
        </main>
      </Router>
      </LocalizationProvider>
    </>
  )
}

export default App
