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
import DisplaySupplierPage from "./pages/DisplaySupplierPage.jsx";
import DisplayEventPage from "./pages/DisplayEventPage.jsx";
import AddEventManualyOrAiPage from "./pages/AddEventManualyOrAiPage.jsx";
import EventAssistant from "./pages/EventAssistant.jsx";
import InviteToEvent from "./pages/InviteToEvent.jsx";
import JoinedEvents from "./pages/JoinedEventsPage.jsx";
import LoginForm from "./pages/LoginForm.jsx";
import RegisterForm from "./pages/RegisterForm.jsx";
import Footer from "./pages/Footer.jsx";

// NEW: import your created events page
import MyCreatedEventsPage from "./pages/MyEventsPage.jsx";

import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

import MainNavigation from "./components/MainNavigation/MainNavigation.jsx";

function App() {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Router>
        <div className="app-layout">
          <header>
            <MainNavigation />
          </header>

          <main className="app-main">
            <Routes>
              <Route path="/" element={<MainPage />} />
              <Route path="/eventAssistant" element={<EventAssistant />} />
              <Route path="/createEvent" element={<AddEvent />} />
              <Route path="/all-events" element={<AllEventsPage />} />
              <Route path="/all-suppliers" element={<AllSuppliersPage />} />
              <Route
                path="/supplier/:supplierId"
                element={<DisplaySupplierPage />}
              />
              <Route path="/addSupplier" element={<AddSupplier />} />
              <Route path="/event/:eventId" element={<DisplayEventPage />} />
              <Route
                path="/createEventChoice"
                element={<AddEventManualyOrAiPage />}
              />
              <Route
                path="/InvitationToEvent/:eventId"
                element={<InviteToEvent />}
              />
              <Route path="/login" element={<LoginForm />} />
              <Route path="/register" element={<RegisterForm />} />
              <Route path="/joinedEvents" element={<JoinedEvents />} />
              <Route path="/createdEvents" element={<MyCreatedEventsPage />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </LocalizationProvider>
  );
}

export default App;
