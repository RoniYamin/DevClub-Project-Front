import "./App.css";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import MainPage from "./pages/MainPage.jsx";
import AddEvent from "./pages/AddEvent";
import AllEventsPage from "./pages/AllEventsPage.jsx";
import AllSuppliersPage from "./pages/AllSuppliersPage.jsx";
import AddSupplier from "./pages/AddSupplier.jsx";

import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

import MainNavigation from './components/MainNavigation/MainNavigation.jsx';
import DisplaySupplierPage from './pages/DisplaySupplierPage.jsx';
import DisplayEventPage from './pages/DisplayEventPage.jsx'
import AddEventManualyOrAiPage from './pages/AddEventManualyOrAiPage.jsx';
import EventAssistant from './pages/EventAssistant.jsx'
import InviteToEvent from './pages/InviteToEvent.jsx';
import MyEventsPage from "./pages/MyEventsPage.jsx";

import LoginForm from "./pages/LoginForm.jsx";
import RegisterForm from "./pages/RegisterForm.jsx";

function App() {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Router>
        <header>
          <MainNavigation />
        </header>
        <main>
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/eventAssistant" element={<EventAssistant />} />
            <Route path="/createEvent" element={<AddEvent />} />
            <Route path="/all-events" element={<AllEventsPage />} />
            <Route path="/all-suppliers" element={<AllSuppliersPage />} />
            <Route path="/supplier/:supplierId" element={<DisplaySupplierPage />} />
            <Route path="/addSupplier" element={<AddSupplier />} />
            <Route path="/event/:eventId" element={<DisplayEventPage />} />
            <Route path="/createEventChoice" element={<AddEventManualyOrAiPage />} />
            <Route path="/InvitationToEvent/:eventId" element={<InviteToEvent />} />
+           <Route path="/login" element={<LoginForm />} />
+           <Route path="/register" element={<RegisterForm />} />
            <Route path="/my-events" element={<MyEventsPage />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </Router>
    </LocalizationProvider>
  );
}

export default App;
