import React, { useEffect, useState } from "react";
import { Container, Typography, Box } from "@mui/material"; 
import { useAuth } from "../context/AuthContext.jsx";
import axios from "axios";
import EventCard from "../components/Event/EventCard.jsx";

export default function JoinedEvents() {
  const { currentUser } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    if (!currentUser) return;

    const fetch = async () => {
      try {
        const token = await currentUser.getIdToken();
        const res = await axios.get(
          "http://localhost:3000/event/participant/me",
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setEvents(res.data || []);
      } catch (err) {
        console.error("Failed to fetch joined events", err);
        setEvents([]);
      } finally {
        setLoading(false);
        setTimeout(() => setFadeIn(true), 100); 
      }
    };

    fetch();
  }, [currentUser]);

  return (
    <Container sx={{ mt: 14.5, mb: 4 }}>
      <Typography
        variant="h4"
        sx={{ fontFamily: "Poppins", color: '#1565c0', fontWeight: 700, mb: 3 }}
      >
        Joined Events
      </Typography>

      {loading ? (
        <Typography
          sx={{
            fontFamily: "Poppins",
            fontStyle: "italic",
            color: "#888",
            fontSize: 20,
            mt: 3,
            opacity: fadeIn ? 1 : 0,
            transition: "opacity 0.8s ease-in-out",
          }}
        >
          Loading…
        </Typography>
      ) : events.length === 0 ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: 3,
            opacity: fadeIn ? 1 : 0,
            transition: "opacity 0.8s ease-in-out",
          }}
        >
          <Typography
            sx={{
              fontFamily: "Poppins",
              fontStyle: "italic",
              color: "#888",
              fontSize: 20,
              textAlign: "center",
            }}
          >
            You haven’t joined any events yet.
          </Typography>
        </Box>
      ) : (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 4, 
            mt: 0,
            opacity: fadeIn ? 1 : 0,
            transform: fadeIn ? "translateY(0)" : "translateY(20px)", 
            transition: "opacity 0.8s ease-in-out, transform 0.8s ease-in-out",
          }}
        >
          {events.map((event) => (
            <EventCard key={event._id} {...event} />
          ))}
        </Box>
      )}
    </Container>
  );
}
