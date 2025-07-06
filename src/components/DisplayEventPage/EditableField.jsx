import React from "react";
import { Box, Typography } from "@mui/material";
import { StyledTextField } from "../../Style/AddEvent";

const textStyle = {
  fontFamily: "Poppins",
  fontSize: {
    xs: "0.95rem",
    sm: "1.05rem",
    md: "1.2rem",
  },
  color: "#4A4A4A",
};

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
        sx={{ ...textStyle, mb: 2, maxWidth: 500 }}
        variant="outlined"
        size="small"
        inputProps={{ "aria-label": label }}
      />
    );
  }
  return (
    <Box
      sx={{
        mb: 2,
        maxWidth: "100%",
        wordWrap: "break-word",
        overflowWrap: "break-word",
      }}
    >
      <Typography
        sx={{
          ...textStyle,
          whiteSpace: "normal",
          wordBreak: "break-word",
          maxWidth: "100%",
        }}
      >
        {value || ""}
      </Typography>
    </Box>
  );
};

export default EditableField;
