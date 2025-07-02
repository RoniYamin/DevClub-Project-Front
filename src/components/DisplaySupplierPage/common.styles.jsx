import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";

const EventContainer = styled(Box)({
  display: "flex",
  flexWrap: "wrap",
  gap: 25,
  justifyContent: "center",
  alignItems: "flex-start",
  px: { xs: 2, md: 4 },
  marginTop: 120,
});

export default EventContainer;
