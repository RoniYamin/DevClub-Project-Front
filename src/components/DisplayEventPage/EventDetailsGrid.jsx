import {
  Typography,
  Box,
  createTheme,
  ThemeProvider,
  TextField,
} from "@mui/material";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import dayjs from "dayjs";
import CelebrationIcon from "@mui/icons-material/Celebration";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";

import LocationAutocomplete from "../AddEvent/LocationAutocomplete.jsx";
import EventTypeSelector from "../AddEvent/EventTypeSelector.jsx";
import { styledCalendar } from "../../Style/displayEvent/displayEvent";

const theme = createTheme({
  typography: {
    fontFamily: "'Poppins', sans-serif",
  },
});

const textStyle = {
  fontSize: {
    xs: "0.95rem",
    sm: "1.05rem",
    md: "1.2rem",
  },
  color: "#4A4A4A",
};

const EventDetailsGrid = ({
  event,
  isEditMode,
  handleChange,
  errors = {},
  setErrors,
  setValidLocation,
  setIsLocationEdited, 
}) => {
  return (
    <ThemeProvider theme={theme}>
      <Box
        display="flex"
        flexDirection="column"
        gap={2}
        sx={{ paddingBottom: 3 }}
      >
        <Box display="flex" alignItems="center" gap={1}>
          <CelebrationIcon sx={{ color: "#4A4A4A" }} />
          {isEditMode ? (
            <EventTypeSelector
              eventType={event.eventType}
              setEventType={(value) => {
                handleChange("eventType", value);
                setErrors?.((prev) => ({ ...prev, eventType: "" }));
              }}
              error={Boolean(errors.eventType)}
              helperText={errors.eventType}
              sx={{ maxWidth: 300 }}
              setErrors={setErrors}
            />
          ) : (
            <Typography sx={{ ...textStyle }}>{event.eventType}</Typography>
          )}
        </Box>

        <Box display="flex" alignItems="center" gap={1}>
          <LocationOnIcon sx={{ color: "#4A4A4A" }} />
          {isEditMode ? (
            <LocationAutocomplete
              location={event.location}
              setLocation={(value) => {
                handleChange("location", value);
                setErrors?.((prev) => ({ ...prev, location: "" }));
              }}
              error={Boolean(errors.location)}
              helperText={errors.location}
              sx={{ maxWidth: 300 }}
              setValidLocation={(validLoc) => {
                if (!validLoc)
                  setErrors((prev) => ({
                    ...prev,
                    location:
                      "Please select a valid location from suggestions.",
                  }));
                else setErrors((prev) => ({ ...prev, location: "" }));
                setValidLocation(validLoc);
              }}
              setIsLocationEdited={setIsLocationEdited} 
            />
          ) : (
            <Typography sx={{ ...textStyle }}>{event.location}</Typography>
          )}
        </Box>

        <Box display="flex" alignItems="center" gap={1}>
          <CalendarTodayIcon sx={{ color: "#4A4A4A" }} />
          {isEditMode ? (
            <DateTimePicker
              value={event.date}
              onChange={(newDate) => {
                handleChange("date", newDate);
                setErrors?.((prev) => ({ ...prev, date: "" }));
              }}
              slots={{ textField: styledCalendar }}
              disablePast
              enableAccessibleFieldDOMStructure={false}
              label="Date"
              renderInput={(params) => (
                <TextField
                  {...params}
                  error={Boolean(errors.date)}
                  helperText={errors.date}
                />
              )}
            />
          ) : (
            <Typography sx={{ ...textStyle }}>
              {dayjs(event.date).format("MMMM D, YYYY h:mm A")}
            </Typography>
          )}
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default EventDetailsGrid;
