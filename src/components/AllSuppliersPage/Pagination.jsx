import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import { ThemeProvider, createTheme } from "@mui/material/styles";

const poppinsTheme = createTheme({
  typography: {
    fontFamily: "Poppins, sans-serif",
  },
});

const BasicPagination = ({ page, totalPages, onPageChange }) => {
  return (
    <ThemeProvider theme={poppinsTheme}>
      <Stack spacing={2} sx={{ mt: 4, alignItems: "center" }}>
        <Pagination count={totalPages} page={page} onChange={onPageChange} />
      </Stack>
    </ThemeProvider>
  );
};

export default BasicPagination;
