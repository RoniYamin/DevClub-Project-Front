import React, { useEffect, useRef, useState } from "react";
import { StyledTextField } from "../../Style/AddEvent";
import { loadGoogleMapsApi } from "../../utils/loadGoogleMapsApi.js";

const LocationAutocomplete = ({
  location,
  setLocation,
  error,
  helperText,
  sx,
  setValidLocation,
}) => {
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
          if (place.formatted_address) {
            setLocation(place.formatted_address);
            setValidLocation && setValidLocation(place.formatted_address);
          } else {
            setValidLocation && setValidLocation("");
          }
        });

        setLoaded(true);
      } catch (error) {
        console.error("Failed to load Google Maps API", error);
      }
    };

    initAutocomplete();
  }, [setLocation, setValidLocation]);

  const onChange = (e) => {
    setLocation(e.target.value);
    // Invalidate valid location until a place is selected from suggestions
    setValidLocation && setValidLocation("");
  };

  return (
    <StyledTextField
      label="Location"
      inputRef={inputRef}
      value={location}
      onChange={onChange}
      fullWidth
      disabled={!loaded}
      error={error}
      helperText={helperText}
      sx={sx}
    />
  );
};

export default LocationAutocomplete;
