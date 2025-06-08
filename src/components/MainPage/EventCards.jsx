import React, { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import EventCard from '../Event/EventCard.jsx';
import EventContainer from './common.styles.jsx';

import axios from 'axios';


const CARDS_PER_PAGE = 3;


const EventCards = () => {
  const [events, setEvents] = useState([]);
  const [page, setPage] = useState(0);

    async function fetchEvents() {
      try {
        const response = await axios.get('http://localhost:3000/event');
        setEvents(response.data.events); 
      } catch (error) {
        console.error('Failed to fetch events:', error);
      }
    }

      
  useEffect(() => {
    fetchEvents();
  }, []);

  const totalPages = Math.ceil(events.length / CARDS_PER_PAGE);
  const paginatedEvents = events.slice(
    page * CARDS_PER_PAGE,
    page * CARDS_PER_PAGE + CARDS_PER_PAGE
  );

  const handlePrev = () => {
    setPage((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setPage((prev) => Math.min(prev + 1, totalPages - 1));
  };

  return (
    <Box sx={{ textAlign: 'center', py: 3 }}>
      <EventContainer>
        {paginatedEvents.map((event, index) => (
          <EventCard key={index} {...event} />
        ))}
      </EventContainer>

      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center', gap: 3 }}>
        <Button variant="outlined" onClick={handlePrev} disabled={page === 0}>
          Previous
        </Button>
        <Button
          variant="outlined"
          onClick={handleNext}
          disabled={page >= totalPages - 1}
        >
          Next
        </Button>
      </Box>
    </Box>
  );
};

export default EventCards;
