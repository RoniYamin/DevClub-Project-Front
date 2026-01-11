import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import EventCard from "../components/Event/EventCard.jsx";
import EventContainer from "../components/AllEventsPage/common.styles.jsx";
import eventApi from "../service/eventApi.js";
import { useAuth } from "../context/AuthContext.jsx";

const MyCreatedEventsPage = () => {
  const { currentUser } = useAuth();
  const [events, setEvents] = useState([]);
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    if (!currentUser) return; 
    fetchCreatedEvents();
  }, [currentUser]);

  const fetchCreatedEvents = async () => {
    try {
      const res = await eventApi.get('/event/host/me'); 
      setEvents(res.data.events);
    } catch (err) {
      console.error('Failed to fetch created events:', err);
    } finally {
      setTimeout(() => setFadeIn(true), 50); 
    }
  };

  return (
    <Box sx={{ textAlign: "center", pt: 15 }}>
      <Typography
        variant="h4"
        sx={{ fontFamily: "Poppins", color:'#1565c0', fontWeight: 700, mb: 3 }}
      >
        Created Events
      </Typography>

      <EventContainer
        sx={{
          mt: 0,
          opacity: fadeIn ? 1 : 0,
          transition: "opacity 0.6s ease-in-out",
        }}
      >
        {events.length > 0 ? (
          events.map((event) => <EventCard key={event._id} {...event} />)
        ) : (
          <Typography
            variant="body1"
            sx={{
              fontFamily: "Poppins",
              color: "#888",
              fontSize: 20,
              fontStyle: 'italic',
              opacity: fadeIn ? 1 : 0,
              transition: "opacity 0.6s ease-in-out",
            }}
          >
            No events yet.
          </Typography>
        )}
      </EventContainer>
    </Box>
  );
};

export default MyCreatedEventsPage;
