import React from "react";
import LocationAutocomplete from "./LocationAutocomplete";
import { SwitchContainer, CustomSwitch } from "../../Style/EventDetailsRight";
import { Box, Typography } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material";
import EventTypeSelector from "./EventTypeSelector";

const poppinsTheme = createTheme({
  typography: {
    fontFamily: `'Poppins', 'Roboto', 'Helvetica', 'Arial', sans-serif`,
  },
});

const EventPrivacyAndType = (props) => {
  return (
    <ThemeProvider theme={poppinsTheme}>
      <Box
        marginTop={5}
        display="flex"
        flexDirection="column"
        alignItems="center"
      >
        <EventTypeSelector
          eventType={props.eventType}
          setEventType={props.setEventType}
          error={props.errors?.eventtype}
          helperText={props.errors?.eventtype}
          setErrors={props.setErrors}
          sx={{}}
        />

        <SwitchContainer>
          <Typography
            variant="body1"
            sx={{
              mr: 1,
              fontFamily: "Poppins",
              fontWeight: 300,
              color: props.isPublic ? "#aaa" : "#1565c0",
            }}
          >
            Private
          </Typography>

          <CustomSwitch
            checked={props.isPublic}
            onChange={(e) => props.setIsPublic(e.target.checked)}
          />

          <Typography
            variant="body1"
            sx={{
              ml: 1,
              fontFamily: "Poppins",
              fontWeight: 300,
              color: props.isPublic ? "#1565c0" : "#aaa",
            }}
          >
            Public
          </Typography>
        </SwitchContainer>
      </Box>
    </ThemeProvider>
  );
};

export default EventPrivacyAndType;
