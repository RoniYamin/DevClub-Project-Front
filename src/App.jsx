import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainPage from "./pages/MainPage.jsx"
import ResponsiveAppBar from './components/MainNavigation/MainNavigation.jsx';
import MainNavigation from './components/MainNavigation/MainNavigation.jsx';

function App() {
  return (
    <>
      <Router>
        <header > 
            <MainNavigation />
             
        </header>
        <main>
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="*" element={<Navigate to="/" />} /> 
          </Routes>     
        </main>
      </Router>
    </>
  )
}

export default App
