import React, { useState, useEffect } from "react";
import { Box, Typography, Button } from "@mui/material";
import { useAuth } from "../../context/AuthContext.jsx";
import EventContainer from "../../components/AllEventsPage/EventsContainer.jsx";
import { StyledButton } from "../../Style/AddEvent.jsx";

const AllEventsPage = () => {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFadeIn(true), 20); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <Box
      sx={{
        pt: 10,
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        alignItems: "center",
        opacity: fadeIn ? 1 : 0,
        transition: "opacity 0.6s ease-in-out",
      }}
    >

      <EventContainer />
    </Box>
  );
};

export default AllEventsPage;
