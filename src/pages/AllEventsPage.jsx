import React from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import { useAuth } from "../context/AuthContext.jsx";
import EventContainer from "../components/AllEventsPage/EventsContainer";
import { StyledButton } from "../Style/AddEvent";

const AllEventsPage = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const handleClick = () => {
    navigate("/createEventChoice");
  };

  return (
    <Box
      sx={{
        pt: 10,
        px: 8,
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {currentUser && (
        <StyledButton
          onClick={handleClick}
          variant="contained"
          sx={{
            borderRadius: 20,
            fontSize: 19,
            fontFamily: "Poppins",
            mb: 4,
          }}
        >
          Create New Event
        </StyledButton>
      )}

      <EventContainer />
    </Box>
  );
};

export default AllEventsPage;
