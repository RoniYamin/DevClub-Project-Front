import { Box, TextField } from "@mui/material";
import { DateTimePicker } from "@mui/x-date-pickers";
import {
  UploadLabel,
  PictureWrapper,
  StyledAvatar,
} from "../../Style/TitleAndPicture";
import { StyledTextField } from "../../Style/AddEvent";
import UploadRoundedIcon from "@mui/icons-material/UploadRounded";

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
          >
            {props.picture ? (
              <StyledAvatar src={props.picture} alt="event" variant="rounded" />
            ) : (
              <>
                <UploadLabel htmlFor="upload-input">
                  <UploadRoundedIcon
                    sx={{ marginLeft: 1, fontSize: "3rem", color: "gray" }}
                  />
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
          <StyledTextField sx={{width: '40vw'}}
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
                src={props.picture || "https://wallpapers.com/images/featured/party-background-pb0p7b3mfbvtwagi.jpg"}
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
