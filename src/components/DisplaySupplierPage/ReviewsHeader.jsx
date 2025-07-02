import * as React from "react";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

const ReviewsHeader = () => {
  return (
    <>
      {" "}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={{ xs: 2, sm: 0 }}
        sx={{
          padding: { xs: "16px", md: "24px" },
          borderRadius: "8px",
        }}
      >
        <Typography
          variant="h6"
          noWrap
          component="a"
          href="#"
          sx={{
            fontFamily: "monospace",
            fontWeight: 700,
            letterSpacing: ".3rem",
            color: "black",
            textDecoration: "none",
            fontSize: { xs: "1.2rem", sm: "1.5rem" },
          }}
        >
          Reviews
        </Typography>
      </Stack>
    </>
  );
};

export default ReviewsHeader;
