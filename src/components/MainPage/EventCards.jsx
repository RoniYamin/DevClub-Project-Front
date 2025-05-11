import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import EventCard from './EventCard.jsx';
import dummyEvents from './DummyDataEvent.jsx';

const CARDS_PER_PAGE = 3;

const EventCards = () => {
  const [page, setPage] = useState(0);

  const totalPages = Math.ceil(dummyEvents.length / CARDS_PER_PAGE);
  const paginatedEvents = dummyEvents.slice(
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
      {/* Cards Container */}
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 3,
          justifyContent: 'center',
          px: { xs: 2, md: 4 },
        }}
      >
        {paginatedEvents.map((event, index) => (
          <EventCard key={index} {...event} />
        ))}
      </Box>

      {/* Pagination Buttons */}
      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center', gap: 2 }}>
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
