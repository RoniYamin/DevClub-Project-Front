import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainPage from "./pages/MainPage.jsx";
import AllEventsPage from './pages/AllEventsPage.jsx';
import MainNavigation from './components/MainNavigation/MainNavigation.jsx';

function App() {
  return (
    <Router>
      <header> 
        <MainNavigation />
      </header>
      <main>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/all-events" element={<AllEventsPage />} />
          <Route path="*" element={<Navigate to="/" />} /> 
        </Routes>     
      </main>
    </Router>
  );
}

export default App;
