import React from "react";
import { Typography, Box } from "@mui/material";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import dayjs from "dayjs";
import EditableField from "./EditableField";
import { StyledTextField } from "../../Style/AddEvent";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import CelebrationIcon from "@mui/icons-material/Celebration";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { styledCalendar } from "../../Style/displayEvent/displayEvent";

const textStyle = {
  fontFamily: "Poppins",
  fontSize: {
    xs: "0.95rem",
    sm: "1.05rem",
    md: "1.2rem",
  },
  color: "#4A4A4A",
};

const EventDetailsGrid = ({ event, isEditMode, handleChange }) => {
  return (
    <>
      <Box display="flex" flexDirection="column" gap={2} sx={{paddingBottom: 3}}>
        <Box display="flex" alignItems="center" gap={1}>
          <CelebrationIcon sx={{color:'#4A4A4A'}}/>
          {isEditMode ? (
            <EditableField
              value={event.eventType}
              fieldName="eventType"
              onChange={handleChange}
              isEditMode={isEditMode}
              sx={{ ...textStyle }}
            />
          ) : (
            <Typography sx={{ ...textStyle }}>
              {event.eventType}
            </Typography>
          )}
        </Box>

        <Box display="flex" alignItems="center" gap={1}>
          <LocationOnIcon sx={{color:'#4A4A4A'}}/>
          {isEditMode ? (
            <EditableField
              value={event.location}
              fieldName="location"
              onChange={handleChange}
              isEditMode={isEditMode}
              sx={{ ...textStyle }}
            />
          ) : (
            <Typography sx={{ ...textStyle }}>
              {event.location}
            </Typography>
          )}
        </Box>

        <Box display="flex" alignItems="center" gap={1}>
          <CalendarTodayIcon sx={{color:'#4A4A4A'}}/>
          {isEditMode ? (
            <DateTimePicker
              value={event.date}
              onChange={(newDate) => handleChange("date", newDate)}
              slots={{ textField: styledCalendar }}
              disablePast
              enableAccessibleFieldDOMStructure={false}
            />
          ) : (
            <Typography sx={{ ...textStyle }}>
              {dayjs(event.date).format("MMMM D, YYYY h:mm A")}
            </Typography>
          )}
        </Box>
      </Box>

     
    </>
  );
};

export default EventDetailsGrid;
