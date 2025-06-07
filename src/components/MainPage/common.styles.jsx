import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";

const EventContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexWrap: "nowrap",            // ❌ no wrapping
  gap: 25,
  justifyContent: "center",      // still centered
  alignItems: "flex-start",
  width: "100%",
  padding: theme.spacing(2),
}));


export default EventContainer;
