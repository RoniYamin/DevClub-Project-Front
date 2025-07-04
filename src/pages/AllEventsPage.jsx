import React from "react";
import Box from "@mui/material/Box";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

import EventContainer from "../components/AllEventsPage/EventsContainer";
import { StyledButton } from "../Style/AddEvent";

const AllEventsPage = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  return (
    <>
      <Box sx={{ mt: 12, px: 8 }}>
        <EventContainer />
      </Box>

      {currentUser && (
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
      )}
    </>
  );
};

export default AllEventsPage;
