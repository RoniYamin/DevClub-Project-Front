import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainPage from "./pages/MainPage.jsx";
import AllEventsPage from './pages/AllEventsPage.jsx';
import AllSuppliersPage from './pages/AllSuppliersPage.jsx';

import MainNavigation from './components/MainNavigation/MainNavigation.jsx';
import DisplaySupplierPage from './pages/DisplaySupplierPage.jsx';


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
           <Route path="/all-suppliers" element={<AllSuppliersPage />} />
           <Route path="/supplier" element={<DisplaySupplierPage />} />
          <Route path="*" element={<Navigate to="/" />} /> 
        </Routes>     
      </main>
    </Router>
  );
}

export default App;
