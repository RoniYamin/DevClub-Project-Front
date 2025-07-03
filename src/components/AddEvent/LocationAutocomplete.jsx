import React, { useEffect, useRef, useState } from "react";
import { TextField } from "@mui/material";
import { loadGoogleMapsApi } from "../../utils/loadGoogleMapsApi.js";
import { StyledTextField } from "../../Style/AddEvent";

const LocationAutocomplete = (props) => {
  const inputRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const initAutocomplete = async () => {
      try {
        const google = await loadGoogleMapsApi();
        const autocomplete = new google.maps.places.Autocomplete(
          inputRef.current,
          {
            types: ["geocode"],
          }
        );

        autocomplete.addListener("place_changed", () => {
          const place = autocomplete.getPlace();
          props.setLocation(place.formatted_address || "");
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
      value={props.location}
      onChange={(e) => props.setLocation(e.target.value)}
      fullWidth
      disabled={!loaded}
      error={props.error}
      helperText={props.helperText}
    />
  );
};

export default LocationAutocomplete;
