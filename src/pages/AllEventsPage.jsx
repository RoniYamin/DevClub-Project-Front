import React from "react";
import { useNavigate } from "react-router-dom";
import { Box, Stack, Typography, Button } from "@mui/material";
import EventContainer from "../components/AllEventsPage/EventsContainer";

const AllEventsPage = () => {
  const navigate = useNavigate();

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
      <Button
        variant="contained"
        onClick={handleClick}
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
      <EventContainer />
    </Box>
  );
};

export default AllEventsPage;
