import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import EventCard from "../Event/EventCard.jsx";
import EventContainer from "./common.styles.jsx";
import axios from "axios";
import BasicPagination from "./Pagination.jsx";

const CARDS_PER_PAGE = 3;

const HistoryCards = () => {
  const [events, setEvents] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchEvents();
  }, [page]);

  const fetchEvents = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/supplier/682a3f79aca3f1f66a003378/history",
        {
          params: {
            page,
            limit: CARDS_PER_PAGE,
          },
        }
      );

      setEvents(response.data.history);
      setTotalPages(response.data.pages);
    } catch (error) {
      console.error("Failed to fetch events:", error);
    }
  };

  return (
    <Box sx={{ textAlign: "center", py: 3 }}>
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

export default HistoryCards;
