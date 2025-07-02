import React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";

import EventContainer from "../components/AllEventsPage/EventsContainer";
import { Title, StyledButton } from "../Style/AddEvent";
const AllEventsPage = () => {
  const navigate = useNavigate();

  return (
    <>
      <Box sx={{ mt: 12, px: 8 }}>
        <EventContainer />
      </Box>

      <Box
        sx={{
          position: "fixed",
          top: 100,
          right: 30,
          zIndex: 1000,
        }}
      >
        <StyledButton
          sx={{ borderRadius: 20 }}
          variant="contained"
          onClick={() => navigate("/createEventChoice")}
        >
          + Event
        </StyledButton>
      </Box>
    </>
  );
};

export default AllEventsPage;
