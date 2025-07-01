import React from "react";
import { Grid, Typography, Box } from "@mui/material";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import dayjs from "dayjs";
import EditableField from "./EditableField";
import { StyledTextField } from "../../Style/AddEvent";

const EventDetailsGrid = ({
  event,
  isEditMode,
  handleChange,
}) => {
  return (
    <Grid container spacing={4}>
        <Box display={'flex'} gap={3}><EditableField
          label="Event Type"
          value={event.eventType}
          fieldName="eventType"
          onChange={handleChange}
          isEditMode={isEditMode}
        />

        

        <EditableField
          label="Location"
          value={event.location}
          fieldName="location"
          onChange={handleChange}
          isEditMode={isEditMode}
        />

        {isEditMode ? (
          <DateTimePicker
            label="Date"
            value={event.date}
            onChange={(newDate) => handleChange("date", newDate)}
            slots={{ textField: StyledTextField }}
            disablePast
            enableAccessibleFieldDOMStructure={false}
          />
        ) : (
          <Typography
            variant="body1"
            sx={{ fontFamily: "Poppins" }}
          >
            {dayjs(event.date).format("MMMM D, YYYY h:mm A")}
          </Typography>
        )}
</Box>
        <EditableField
          label="Description"
          value={event.description}
          fieldName="description"
          onChange={handleChange}
          isEditMode={isEditMode}
          multiline 
          sx={{maxHeight: 10, height: 10}}
        />
    </Grid>
  );
};

export default EventDetailsGrid;
