import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography, Button } from "@mui/material";
import { useAuth } from "../context/AuthContext.jsx";
import EventContainer from "../components/AllEventsPage/EventsContainer";
import { StyledButton } from "../Style/AddEvent";

const AllEventsPage = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFadeIn(true), 20); 
    return () => clearTimeout(timer);
  }, []);

  const handleClick = () => {
    navigate("/createEventChoice");
  };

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
      {currentUser && (
        <Button
          onClick={handleClick}
          variant="contained"
          sx={{
            position: "relative",
            width: { xs: "100%", sm: "auto" },
            fontSize: { xs: "1rem", sm: "1.3rem" },
            textTransform: "none",
            fontFamily: "Poppins",
            color: "#1565c0",
            background: "none",
            paddingTop: 2,
            boxShadow: "none",
            borderRadius: 20,

            "&:hover": {
              boxShadow: "none",
              color: "#1e7ce2",
            },

            "&:focus": {
              boxShadow: "none",
            },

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

            "&:hover::after": {
              width: "100%",
            },
          }}
        >
          Create New Event
        </Button>
      )}

      <EventContainer />
    </Box>
  );
};

export default AllEventsPage;
