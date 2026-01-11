import { Box, Button } from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import party from "../../assets/party.jpg";

const ImageUploader = ({ currentImage, onImageChange, isEditMode }) => {
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageChange(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Box
      sx={{
        position: "relative",
        width: 600,
        height: 330,
        maxWidth: "100%",
        borderRadius: 3,
        overflow: "hidden",
      }}
    >
      <Box
        component="img"
        src={currentImage || party}
        alt="Invitation"
        sx={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
        onError={(e) => (e.target.style.display = "none")}
      />

      {isEditMode && (
        <Button
          variant="contained"
          component="label"
          sx={{
            position: "absolute",
            bottom: 0,
            right: 0,
            width: 48,
            height: 48,
            minWidth: 0,
            padding: 0,
            borderRadius: "12px 0 0 0",
            bgcolor: "#5AA3E0",
            color: "white",
            ":hover": { bgcolor: "#4896d8" },
          }}
        >
          <UploadFileIcon />
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={handleFileChange}
          />
        </Button>
      )}
    </Box>
  );
};

export default ImageUploader;
