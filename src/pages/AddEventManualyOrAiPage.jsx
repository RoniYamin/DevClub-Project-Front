import React, { useState, useEffect } from "react";
import { Box, Stack, Typography, Fade } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Title, StyledButton } from "../Style/AddEvent";

const AddEventManualyOrAiPage = () => {
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 8);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Fade in={visible} timeout={600}>
      <Box>
        <Title paddingTop={20} fontSize={35}>
          Create New Event
        </Title>
        <Typography
          sx={{
            fontFamily: "Poppins",
            fontWeight: 400,
            fontSize: "1.4rem",
            paddingBottom: "1rem",
            marginTop: 1,
            color: "black",
          }}
        >
          How would you like to create your event?
        </Typography>

        <Stack gap={3} display="flex" flexDirection="row" marginTop={1}>
          <StyledButton onClick={() => navigate("/eventAssistant")} >
            Create Using AI
          </StyledButton>
          <StyledButton onClick={() => navigate("/createEvent")}>
            Create Manually
          </StyledButton>
        </Stack>
      </Box>
    </Fade>
  );
};

export default AddEventManualyOrAiPage;
