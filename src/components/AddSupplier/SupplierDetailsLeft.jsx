import React from "react";
import { Box, TextField } from "@mui/material";
import {
  PictureWrapper,
  StyledAvatar,
  UploadLabel,
} from "../../Style/AddSupplier";

const SupplierDetailsLeft = ({ name, setName, image, setImage, errors }) => {
  const handlePictureChange = (e) => {
    if (e.target.files?.[0]) {
      setImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <TextField
        label="Supplier Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        fullWidth
        error={Boolean(errors?.name)}
        helperText={errors?.name}
      />
      <PictureWrapper
        onClick={() => document.getElementById("upload-input").click()}
      >
        {image ? (
          <StyledAvatar src={image} alt="supplier" variant="rounded" />
        ) : (
          <UploadLabel htmlFor="upload-input">Upload Picture</UploadLabel>
        )}
      </PictureWrapper>
      <input
        type="file"
        id="upload-input"
        accept="image/*"
        hidden
        onChange={handlePictureChange}
      />
    </Box>
  );
};

export default SupplierDetailsLeft;
