import { Typography, Box } from "@mui/material";
import EditableField from "./EditableField";

const EventDescription = ({ description, isEditMode, handleChange }) => {
  return (
    <>
      <Typography
        variant="h4"
        sx={{
          fontFamily: "Poppins",
          fontWeight: "700",
          letterSpacing: ".0.001px",
          color: "#5AA3E0",
          mb: 1.5,
          fontSize: { xs: "1rem", sm: "2rem" },
          pt: 1,
        }}
      >
        About The Event
      </Typography>

      <Box
        sx={{
          mt: 2,
          display: "flex",
          justifyContent: "center",
          pb: 12,
        }}
      >
        <EditableField
          value={description || "-"}
          fieldName="description"
          onChange={handleChange}
          isEditMode={isEditMode}
          sx={{
            fontFamily: "Poppins",
            fontSize: "1rem",
            color: "#4A4A4A",
          }}
        />
      </Box>
    </>
  );
};

export default EventDescription;
