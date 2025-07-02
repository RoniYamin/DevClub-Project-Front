import LocationAutocomplete from "./LocationAutocomplete";
import { SwitchContainer, CustomSwitch } from "../../Style/EventDetailsRight";
import { Box, Typography } from "@mui/material";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { createTheme, ThemeProvider } from "@mui/material";

const poppinsTheme = createTheme({
  typography: {
    fontFamily: `'Poppins', 'Roboto', 'Helvetica', 'Arial', sans-serif`,
  },
});

const EventPrivacyAndType = (props) => {
  const [eventTypes, setEventTypes] = useState([]);

  useEffect(() => {
    const fetchEventTypes = async () => {
      const response = await axios.get("http://localhost:3000/event/eventTypes");
      setEventTypes(response.data.eventTypes);
    };
    fetchEventTypes();
  }, []);

  return (
    <ThemeProvider theme={poppinsTheme}>
      <Box
        marginTop={5}
        display="flex"
        flexDirection="column"
        alignItems="center"
      >
        <Autocomplete
          disablePortal
          value={props.eventType}
          onChange={(event, newValue) => props.setEventType(newValue || "")}
          options={eventTypes}
          sx={{
            width: "30vw",
            fontFamily: "Poppins",
            "& .MuiOutlinedInput-root": {
              borderRadius: "12px",
              "&:hover fieldset": {
                borderColor: "#1565c0",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#1565c0",
              },
            },
            paddingBottom: "1vw",
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Event Type"
              onFocus={() => props.setErrors((prev) => ({ ...prev, eventtype: "" }))}
              error={Boolean(props.errors.eventtype)}
              helperText={props.errors.eventtype}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                },
              }}
            />
          )}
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
