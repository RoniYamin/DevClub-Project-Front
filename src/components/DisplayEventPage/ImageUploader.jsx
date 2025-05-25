import React from "react";
import { Box, Button, Stack } from "@mui/material";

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
    <Box mb={5} textAlign="center">
      {isEditMode ? (
        <Stack direction="column" alignItems="center" spacing={2}>
          <Box
            component="img"
            src={currentImage}
            alt="Invitation"
            sx={{
              width: "100%",       
              maxHeight: 400,      
              borderRadius: 12,
              objectFit: "contain" 
            }}
          />
          <Button variant="contained" component="label">
            Upload Image
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={handleFileChange}
            />
          </Button>
        </Stack>
      ) : (
        <Box
          component="img"
          src={currentImage}
          alt="Invitation"
          sx={{
            width: "100%",
            maxHeight: 200,
            borderRadius: 12,
            objectFit: "contain"
          }}
          onError={(e) => (e.target.style.display = "none")}
        />
      )}
    </Box>
  );
};


export default ImageUploader;
