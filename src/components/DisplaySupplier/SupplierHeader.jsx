import React from "react";
import { Stack, Typography, Button } from "@mui/material";

const SupplierHeader = ({ isEditMode, setIsEditMode, onCancel, isOwner }) => {
  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      mb={4}
    >
      <Typography variant="h4" fontWeight="bold" color="#5AA3E0" fontSize={40}>
        Supplier Details
      </Typography>

      {isOwner && (
        <Button
          variant="outlined"
          onClick={() => {
            if (isEditMode && onCancel) onCancel();
            else setIsEditMode(true);
          }}
          sx={{
            color: "#5AA3E0",
            borderColor: "#5AA3E0",
            backgroundColor: "transparent",
            boxShadow: "none",
            "&:hover": {
              backgroundColor: "#5AA3E0",
              color: "#fff",
              borderColor: "#5AA3E0",
            },
          }}
        >
          {isEditMode ? "Cancel" : "Edit"}
        </Button>
      )}
    </Stack>
  );
};

export default SupplierHeader;
