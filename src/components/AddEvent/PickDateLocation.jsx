import React, { useEffect, useRef, useState } from "react";
import { Box } from "@mui/material";
import { DateTimePicker } from "@mui/x-date-pickers";
import { StyledTextField } from "../../Style/AddEvent";
import { loadGoogleMapsApi } from "../../utils/loadGoogleMapsApi.js";

const LocationAutocomplete = ({ location, setLocation, error, helperText }) => {
  const inputRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const initAutocomplete = async () => {
      try {
        const google = await loadGoogleMapsApi();
        const autocomplete = new google.maps.places.Autocomplete(
          inputRef.current,
          { types: ["geocode"] }
        );

        autocomplete.addListener("place_changed", () => {
          const place = autocomplete.getPlace();
          setLocation(place.formatted_address || "");
        });

        setLoaded(true);
      } catch (error) {
        console.error("Failed to load Google Maps API", error);
      }
    };

    initAutocomplete();
  }, []);

  return (
    <StyledTextField
      label="Location"
      inputRef={inputRef}
      value={location}
      onChange={(e) => setLocation(e.target.value)}
      fullWidth
      disabled={!loaded}
      error={error}
      helperText={helperText}
      sx={{ marginTop: "1.5vw" }}
    />
  );
};

const PickDateLocation = ({ date, setDate, location, setLocation, errors }) => {
  return (
    <Box display="flex" flexDirection="column" gap={2}>
      <DateTimePicker
        label="Event Date"
        value={date}
        onChange={(newValue) => setDate(newValue)}
        ampm={false}
        enableAccessibleFieldDOMStructure={false}
        slots={{
          textField: StyledTextField,
        }}
        slotProps={{
          textField: {
            error: Boolean(errors?.date),
            helperText: errors?.date,
          },
        }}
      />

      <LocationAutocomplete
        location={location}
        setLocation={setLocation}
        error={Boolean(errors?.location)}
        helperText={errors?.location}
      />
    </Box>
  );
};

export default PickDateLocation;
