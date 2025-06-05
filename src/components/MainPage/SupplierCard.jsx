import * as React from "react";
import {
  Card,
  CardActions,
  CardContent,
  CardMedia,
  CardHeader,
  IconButton,
  Typography,
  Collapse,
  Avatar,
  Button,
  Box,
  Rating,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";

const SupplierCard = ({
  id,
  name,
  image,
  supplierType,
  rank,
  description,
  history = [],
}) => {
  return (
    <Card
      sx={{
        maxWidth: 550,
        width: 550,
        display: "flex",
        flexDirection: "column",
        transition:
          "background-color 0.3s ease, width 0.3s ease, max-width 0.3s ease",
        borderRadius: 5,
        boxShadow: "none",
        maxHeight: 450,
        "&:hover": {
          backgroundColor: "#f5f5f5",
          cursor: "pointer",
          boxShadow: " 0.2px 0.2px 20px #ddd",
        },
      }}
    >
      <CardMedia component="img" alt={name} height="300" image={image} />
      <CardContent height={0}>
        <Box display="flex" justifyContent="center">
          <Rating
            sx={{ color: "#78ebeb" }}
            value={parseFloat(rank)}
            precision={0.1}
            readOnly
          />
        </Box>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            fontFamily: "sans-serif",
            fontWeight: 900,
            fontSize: "1.5rem",
            color: "#5AA3E0 ",
          }}
        >
          {supplierType + " "} {name}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default SupplierCard;
