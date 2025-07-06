import { Typography } from "@mui/material";
import EditableField from "./EditableField";

const EventDescription = ({ description, isEditMode, handleChange }) => {
  return (
    <>
      <Typography
        variant="h4"
        sx={{
          fontFamily: "inherit",
          fontWeight: "900",
          letterSpacing: ".0.001px",
          color: "#5AA3E0",
          mb: 1.5,
          fontSize: { xs: "1rem", sm: "2rem" },
        }}
      >
        Description
      </Typography>

      <EditableField
        value={description || "-"}
        fieldName="description"
        onChange={handleChange}
        isEditMode={isEditMode}
        multiline
        sx={{
          mt: 2,
          textAlign: "left",
          fontFamily: "Poppins",
          fontSize: "1rem",
          color: "#4A4A4A",
          maxWidth: 300,
        }}
      />
    </>
  );
};

export default EventDescription;
