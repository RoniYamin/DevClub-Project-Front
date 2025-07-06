import React from "react";
import { Box, Button } from "@mui/material";

const SupplierDetailsEditMode = ({
  isEditMode,
  isSaving,
  supplierId,
  supplier,
  setIsSaving,
  setIsEditMode,
  handleSave,
}) => {
  if (!isEditMode) return null;

  return (
    <Box mt={4} textAlign="center">
      <Button
        variant="outlined"
        onClick={() =>
          handleSave({ supplierId, supplier, setIsSaving, setIsEditMode })
        }
        disabled={isSaving}
        sx={{
          color: "#5AA3E0",
          borderColor: "#5AA3E0",
          backgroundColor: "transparent",
          boxShadow: "none",
          "&:hover": {
            backgroundColor: "#5AA3E0",
            color: "#fff",
            borderColor: "#5AA3E0",
            boxShadow: "none",
          },
        }}
      >
        {isSaving ? "Saving..." : "Save Changes"}
      </Button>
    </Box>
  );
};

export default SupplierDetailsEditMode;
