import React from "react";
import { Box, TextField, Typography } from "@mui/material";
import {StyledTextField} from "../../Style/AddEvent"

const EditableField = ({
  label,
  value,
  fieldName,
  onChange,
  isEditMode,
  type = "text",
  multiline = false,
}) => {
  if (isEditMode) {
    return (
      <StyledTextField
        label={label}
        type={type}
        fullWidth
        value={value ?? ""}
        onChange={(e) => onChange(fieldName, e.target.value)}
        multiline={multiline}
        rows={multiline ? 4 : undefined}
        sx={{ mb: 2 }}
        variant="outlined"
        size="small"
        inputProps={{ "aria-label": label }}
        
      />
    );
  }
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 0.5 }}>
        {label}
      </Typography>
      <Typography variant="body1" color="text.primary" fontWeight={500}>
        {value || "-"}
      </Typography>
    </Box>
  );
};

export default EditableField;
