import React, { useEffect, useState } from "react";
import { Container, Typography, Box } from "@mui/material"; // הוספתי Box פה
import { useAuth } from "../context/AuthContext.jsx";
import axios from "axios";
import EventCard from "../components/Event/EventCard.jsx";
// הסרתי את הייבוא של EventContainer

export default function MyEventsPage() {
  const { currentUser } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) return;
    const fetch = async () => {
      try {
        const token = await currentUser.getIdToken();
        const res = await axios.get(
          "http://localhost:3000/event/participant/me",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setEvents(res.data);
      } catch (err) {
        console.error("Failed to fetch my events", err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [currentUser]);

  return (
    <Container sx={{ mt: 14.5, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        My Events
      </Typography>

      {loading ? (
        <Typography>Loading…</Typography>
      ) : events.length === 0 ? (
        <Typography>You haven’t joined any events yet.</Typography>
      ) : (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 4,
            mt: 0,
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
