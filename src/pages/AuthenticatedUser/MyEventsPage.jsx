import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import EventCard from "../../components/Event/EventCard.jsx";
import EventContainer from "../../components/AllEventsPage/common.styles.jsx";
import eventApi from "../../service/event/eventApi.js";
import { useAuth } from "../../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

const MyCreatedEventsPage = () => {
  const { currentUser } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fadeIn, setFadeIn] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser) return; 
    fetchCreatedEvents();
  }, [currentUser]);

  const fetchCreatedEvents = async () => {
    try {
      const res = await eventApi.get('/event/host/me'); 
      setEvents(res.data.events || []);
    } catch (err) {
      console.error('Failed to fetch created events:', err);
      setEvents([]);
    } finally {
      setLoading(false);
      setTimeout(() => setFadeIn(true), 60); 
    }
  };

  const fadeStyles = {
    opacity: fadeIn ? 1 : 0,
    transform: fadeIn ? "translateY(0)" : "translateY(20px)",
    transition: "opacity 0.8s ease-in-out, transform 0.8s ease-in-out",
  };

  return (
    <Box sx={{ textAlign: "center", pt: 15, mb: 10 }}>
      <Typography
        variant="h4"
        sx={{ fontFamily: "Poppins", color:'#1565c0', fontWeight: 700, mb: 3 }}
      >
        Created Events
      </Typography>

      {currentUser && (
        <Button
          onClick={() => navigate("/createEvent")}
          variant="contained"
          sx={{
            position: "relative",
            width: { xs: "100%", sm: "auto" },
            fontSize: { xs: "1rem", sm: "1.3rem" },
            textTransform: "none",
            fontFamily: "Poppins",
            color: "#1565c0",
            background: "none",
            marginBottom: 2,
            boxShadow: "none",
            borderRadius: 20,
            "&:hover": { boxShadow: "none", color: "#1e7ce2" },
            "&:focus": { boxShadow: "none" },
            "&::after": {
              content: '""',
              position: "absolute",
              left: 0,
              bottom: 4,
              width: "0%",
              height: "2px",
              backgroundColor: "#1e7ce2",
              transition: "width 0.3s ease-in-out",
            },
            "&:hover::after": { width: "100%" },
          }}
        >
          Create New Event
        </Button>
      )}

      {loading ? (
        <Typography
          sx={{
            fontFamily: "Poppins",
            fontStyle: "italic",
            color: "#888",
            fontSize: 20,
            mt: 3,
            ...fadeStyles,
          }}
        >
          Loading…
        </Typography>
      ) : events.length === 0 ? (
        <Box sx={{ mt: 3, ...fadeStyles }}>
          <Typography
            variant="body1"
            sx={{
              fontFamily: "Poppins",
              color: "#888",
              fontSize: 20,
              fontStyle: 'italic',
              textAlign: "center",
            }}
          >
            No events yet.
          </Typography>
        </Box>
      ) : (
        <EventContainer
          sx={{
            mt: 0,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 4,
            ...fadeStyles,
          }}
        >
          {events.map((event) => (
            <EventCard key={event._id} {...event} />
          ))}
        </EventContainer>
      )}
    </Box>
  );
};

export default MyCreatedEventsPage;
