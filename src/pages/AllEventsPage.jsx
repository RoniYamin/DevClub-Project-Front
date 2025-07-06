import React from "react";
import Box from "@mui/material/Box";

import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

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
        <Typography
          variant="h6"
          noWrap
          component="a"
          sx={{
            fontFamily: "inherit",
            fontWeight: "900",
            letterSpacing: ".0.001px",
            color: "#1565c0",
            textDecoration: "none",
            textAlign: "left",
            fontSize: { xs: "2rem", sm: "2.5rem" },
          }}
        >
          Events
        </Typography>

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
          sx={{ borderRadius: 20, fontSize: 19, fontFamily: "Poppins" }}
          variant="contained"
          onClick={() => navigate("/createEventChoice")}
        >
          Create New Event
        </StyledButton>
      </Box>
      )}
    </>
  );
};

export default AllEventsPage;
