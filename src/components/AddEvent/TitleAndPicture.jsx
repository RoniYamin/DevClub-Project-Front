import { Box, TextField } from "@mui/material";
import {
  PictureWrapper,
  StyledAvatar,
  UploadLabel,
} from "../../Style/TitleAndPicture";
import { StyledTextField } from "../../Style/AddEvent";
import party from "../../assets/party.jpg";

const TitleAndPicture = (props) => {
  const handlePictureChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      props.setPicture(URL.createObjectURL(e.target.files[0]));
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      {props.activeStep === 0 && (
        <>
          <PictureWrapper
            onClick={() => document.getElementById("upload-input").click()}
            sx={{
              border: "2px dashed gray",
              height: 200,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              cursor: "pointer",
              color: "gray",
              fontSize: "1.5rem",
              userSelect: "none",
            }}
          >
            {props.picture ? (
              <StyledAvatar src={props.picture} alt="event" variant="rounded" />
            ) : (
              "Upload Invitation Picture"
            )}
          </PictureWrapper>

          <input
            type="file"
            id="upload-input"
            accept="image/*"
            hidden
            onChange={handlePictureChange}
          />

          <StyledTextField
            sx={{ width: "40vw" }}
            label="Event Title"
            value={props.title}
            onChange={(e) => props.setTitle(e.target.value)}
            fullWidth
            error={Boolean(props.errors?.title)}
            helperText={props.errors?.title}
          />
        </>
      )}

      {props.activeStep > 0 && (
        <Box>
          <PictureWrapper>
            <StyledAvatar
              src={props.picture || party}
              alt="event"
              variant="rounded"
              sx={{
                width: "40vw",
                height: "50vh",
                objectFit: "cover",
                borderRadius: 3,
              }}
            />
          </PictureWrapper>

          <Box
            sx={{
              fontFamily: "sans-serif",
              fontWeight: 900,
              fontSize: "1.5rem",
              color: "#5AA3E0",
            }}
            marginTop={"1vw"}
          >
            {props.title}
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default TitleAndPicture;
