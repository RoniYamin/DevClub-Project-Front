import React, { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import EventCard from '../Event/EventCard.jsx';
import EventContainer from './common.styles.jsx';
import axios from 'axios';
import BasicPagination from './Pagination.jsx';

const CARDS_PER_PAGE = 12;

const EventCards = () => {
  const [events, setEvents] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchEvents();
  }, [page]);

  const fetchEvents = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/event', {
        params: {
          page,
          limit: CARDS_PER_PAGE,
        },
      });

      setEvents(response.data.events);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Failed to fetch events:', error);
    }
  };

  return (
    <Box sx={{ textAlign: 'center', py: 3 }}>
      <EventContainer sx={{ mt: 0 }}>
        {events.map((event, index) => (
          <EventCard key={index} {...event} />
       ))}
      </EventContainer>

        <BasicPagination
          page={page}
          totalPages={totalPages}
          onPageChange={(event, value) => setPage(value)}
        />
      
    </Box>
  );
};

export default EventCards;
