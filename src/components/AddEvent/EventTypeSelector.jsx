import React, { useEffect, useState } from "react";
import { TextField, Autocomplete } from "@mui/material";
import axios from "axios";

const EventTypeSelector = ({
  eventType,
  setEventType,
  error,
  helperText,
  sx,
  setErrors,
}) => {
  const [eventTypes, setEventTypes] = useState([]);

  useEffect(() => {
    const fetchEventTypes = async () => {
      try {
        const response = await axios.get("http://localhost:3000/event/eventTypes");
        setEventTypes(response.data.eventTypes || []);
      } catch (err) {
        console.error("Error fetching event types:", err);
      }
    };

    fetchEventTypes();
  }, []);

  return (
    <Autocomplete
      disablePortal
      value={eventType}
      onChange={(event, newValue) => {
        setEventType(newValue || "");
      }}
      options={eventTypes}
      sx={{
        width: "30vw",
        fontFamily: "Poppins",
        ...sx,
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
          onFocus={() => setErrors?.((prev) => ({ ...prev, eventType: "" }))}
          error={Boolean(error)}
          helperText={helperText}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "12px",
            },
          }}
        />
      )}
    />
  );
};

export default EventTypeSelector;
