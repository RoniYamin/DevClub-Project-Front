import { Box, TextField } from "@mui/material";
import { DateTimePicker } from "@mui/x-date-pickers";
import {
  UploadLabel,
  PictureWrapper,
  StyledAvatar,
} from "../../Style/EventDetailsLeft";
import { StyledTextField } from "../../Style/AddEvent";
import UploadRoundedIcon from "@mui/icons-material/UploadRounded";

const EventDetailsLeft = (props) => {
  const handlePictureChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      props.setPicture(URL.createObjectURL(e.target.files[0]));
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <StyledTextField
        label="Event Title"
        value={props.title}
        onChange={(e) => props.setTitle(e.target.value)}
        fullWidth
        error={Boolean(props.errors?.title)}
        helperText={props.errors?.title}
      />

      <PictureWrapper
        onClick={() => document.getElementById("upload-input").click()}
      >
        {props.picture ? (
          <StyledAvatar src={props.picture} alt="event" variant="rounded" />
        ) : (
          <>
            <UploadLabel htmlFor="upload-input">
              Upload Invitation Picture
              <UploadRoundedIcon sx={{ marginLeft: 1 }} />
            </UploadLabel>
          </>
        )}
      </PictureWrapper>

      <input
        type="file"
        id="upload-input"
        accept="image/*"
        hidden
        onChange={handlePictureChange}
      />

      {/* <DateTimePicker
        label="Event Date"
        value={props.date}
        onChange={(newValue) => props.setDate(newValue)}
        ampm={false}
        enableAccessibleFieldDOMStructure={false}

        slots={{
          textField: StyledTextField,
        }}
        slotProps={{
          textField: {
            error: Boolean(props.errors?.date),
            helperText: props.errors?.date,
          }
        }}
      /> */}
    </Box>
  );
};

export default EventDetailsLeft;
