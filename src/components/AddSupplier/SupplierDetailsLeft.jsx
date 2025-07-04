import { Box } from "@mui/material";
import {
  PictureWrapper,
  StyledAvatar,
  UploadLabel,
} from "../../Style/AddSupplier";
import { StyledTextField } from "../../Style/AddEvent";

const SupplierDetailsLeft = ({ name, setName, image, setImage, errors }) => {
  const handlePictureChange = (e) => {
    if (e.target.files?.[0]) {
      setImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <StyledTextField
        label="Supplier Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        fullWidth
        error={Boolean(errors?.name)}
        helperText={errors?.name}
        sx={{width: 540}}
      />
      <PictureWrapper
        onClick={() => document.getElementById("upload-input").click()}
        sx={{height: 200}}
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
