import { Box, Button } from "@mui/material";
import { supplierDetailsStyles as styles } from "../../Style/displaySupplier/supplierDetailsEditMode.js";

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
    <Box sx={styles.editButtonBox}>
      <Button
        variant="outlined"
        onClick={() =>
          handleSave({ supplierId, supplier, setIsSaving, setIsEditMode })
        }
        disabled={isSaving}
        sx={styles.editButton}
      >
        {isSaving ? "Saving..." : "Save Changes"}
      </Button>
    </Box>
  );
};

export default SupplierDetailsEditMode;
