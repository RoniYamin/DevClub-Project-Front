import SupplierHeader from "./SupplierHeader.jsx";
import SupplierCards from "./SupplierCards.jsx";
import Box from "@mui/material/Box";

const SuppliersContainer = () => {
  return (
    <>
      <Box marginTop={8}>
        <SupplierHeader></SupplierHeader>
        <SupplierCards></SupplierCards>
      </Box>
    </>
  );
};

export default SuppliersContainer;
