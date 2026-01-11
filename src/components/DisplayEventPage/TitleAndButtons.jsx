import { Stack, Typography, IconButton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Close";
import { StyledTextField } from "../../Style/AddEvent";

const TitleAndButtons = ({
  title,
  isEditMode,
  isSaving,
  handleSave,
  setIsEditMode,
  event,
  eventId,
  setIsSaving,
  handleChange,
  errors,
  currentUser,
}) => {
  const isHost = currentUser?.uid === event?.host;

  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      mb={4}
    >
      {!isEditMode && (
        <Typography
          variant="h4"
          sx={{
            fontFamily: "Poppins",
            fontWeight: "700",
            letterSpacing: ".0.001px",
            color: "#5AA3E0",
            fontSize: { xs: "1.5rem", sm: "2.5rem" },
          }}
        >
          {title}
        </Typography>
      )}

      {isEditMode && (
        <StyledTextField
          error={!!errors?.title}
          helperText={errors?.title}
          label="Event Title"
          value={title}
          onChange={(e) => handleChange("title", e.target.value)}
          InputLabelProps={{ shrink: true }}
          fullWidth
          sx={{
            width: 332,
            fontFamily: "Poppins",
            "& .MuiInputBase-input": {
              fontWeight: 700,
              fontFamily: "Poppins",
              color: "#5AA3E0",
              fontSize: 35,
            },
            "& .MuiOutlinedInput-root": {
              borderRadius: "12px",
            },
            "& .MuiInputLabel-root": {
              fontFamily: "Poppins",
            },
          }}
        />
      )}

      <Stack direction="row" spacing={1}>
        {isEditMode ? (
          <>
            <IconButton
              onClick={() => {
                handleSave(event, eventId, setIsSaving, setIsEditMode);
              }}
              disabled={isSaving}
              sx={{
                color: "#5AA3E0",
                backgroundColor: "transparent",
                "&:hover": {
                  backgroundColor: "rgba(76, 17, 52, 0.1)",
                },
              }}
            >
              <SaveIcon />
            </IconButton>
            <IconButton
              onClick={() => setIsEditMode(false)}
              sx={{
                color: "#5AA3E0",
                backgroundColor: "transparent",
                "&:hover": {
                  backgroundColor: "rgba(90,163,224,0.1)",
                },
              }}
            >
              <CancelIcon />
            </IconButton>
          </>
        ) : (
          isHost && (
            <IconButton
              onClick={() => setIsEditMode(true)}
              sx={{
                color: "#5AA3E0",
                backgroundColor: "transparent",
                "&:hover": {
                  backgroundColor: "rgba(90,163,224,0.1)",
                },
              }}
            >
              <EditIcon />
            </IconButton>
          )
        )}
      </Stack>
    </Stack>
  );
};

export default TitleAndButtons;
