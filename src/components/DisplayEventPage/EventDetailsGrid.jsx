import React from "react";
import { Grid, Typography } from "@mui/material";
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
    <Grid container spacing={4} >
      <Grid item xs={12} sm={6}>
        <EditableField
          label="Event Type"
          value={event.eventType}
          fieldName="eventType"
          onChange={handleChange}
          isEditMode={isEditMode}
          
        />

        {isEditMode ? (
          <DateTimePicker
            label="Date"
            value={event.date}
            onChange={(newDate) => handleChange("date", newDate)}
            slots={{ textField: StyledTextField, }}
             slotProps={{
                      textField: {
                      }
                    }}
            disablePast
            enableAccessibleFieldDOMStructure={false}
          />
        ) : (
          <Typography variant="body1" fontWeight={500} mb={3}>
            {dayjs(event.date).format("MMMM D, YYYY h:mm A")}
          </Typography>
        )}
      </Grid>

      <Grid item xs={12} sm={6}>
        <EditableField
          label="Location"
          value={event.location}
          fieldName="location"
          onChange={handleChange}
          isEditMode={isEditMode}
        />
      </Grid>

      <Grid item xs={12}>
        <EditableField
          label="Description"
          value={event.description}
          fieldName="description"
          onChange={handleChange}
          isEditMode={isEditMode}
          multiline
          
        />
      </Grid>
    </Grid>
  );
};

export default EventDetailsGrid;
