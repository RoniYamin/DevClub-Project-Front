import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

const BasicPagination = ({ page, totalPages, onPageChange }) => {
  console.log(totalPages);
  console.log(page);
  return (
    <Stack
      spacing={2}
      sx={{ mt: 4, alignItems: "center", fontFamily: "Poppins", mt: 10}}
    >
      <Pagination
        count={totalPages}
        page={page}
        onChange={onPageChange}
        sx={{
          "& .MuiPaginationItem-root": {
            fontFamily: "Poppins",
             fontSize: 18
          },
        }}
      />
    </Stack>
  );
};

export default BasicPagination;
