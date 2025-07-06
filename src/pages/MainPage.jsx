import EventContainer from "../components/MainPage/EventContainer";
import SupplierContainer from "../components/MainPage/SupplierContainer";
import Box from "@mui/material/Box";

const MainPage = () => {
  return (
    <>
      <Box sx={{ mt: 12, px: 8 }}>
        {" "}
        <EventContainer />
      </Box>

      <Box sx={{ mt: 4, px: 8 }}>
        {" "}
        <SupplierContainer />
      </Box>
    </>
  );
};

export default MainPage;
