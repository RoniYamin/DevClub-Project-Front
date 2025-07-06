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
import { useNavigate } from "react-router-dom";
import male from "../../assets/male.jpg";

const SupplierCard = ({
  id,
  name,
  image,
  supplierType,
  rank,
  description,
  history = [],
}) => {
  const navigate = useNavigate();

  const imageUrl = image && image.trim() !== "" ? image : male;

  const handleNavigate = () => {
    navigate(`/supplier/${id}`);
  };

  return (
    <Card
      sx={{
        maxWidth: 550,
        width: 550,
        display: "flex",
        flexDirection: "column",
        borderRadius: 5,
        boxShadow: "0.2px 0.2px 20px #ddd",
        minHeight: 500,
        transition:
          "background-color 0.3s ease, width 0.3s ease, max-width 0.3s ease",
        "&:hover": {
          backgroundColor: "#f5f5f5",
          cursor: "pointer",
          boxShadow: "0.2px 0.2px 20px #ddd",
        },
      }}
      onClick={handleNavigate}
    >
      <CardMedia
        component="img"
        alt={name}
        height="410"
        image={imageUrl || male}
        sx={{ cursor: "pointer", mb: 2}}
        onClick={(e) => {
          e.stopPropagation();
          handleNavigate();
        }}
      />
      <CardContent
        sx={{
          paddingTop: 0,
          paddingBottom: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Box mb={1}>
          <Rating
            sx={{ color: "#78ebeb" }}
            value={parseFloat(rank)}
            precision={0.1}
            readOnly
            onClick={(e) => e.stopPropagation()}
          />
        </Box>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            fontFamily: "sans-serif",
            fontWeight: 900,
            fontSize: "1.5rem",
            color: "#5AA3E0",
            textAlign: "center",
          }}
        >
          {supplierType + " "} {name}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default SupplierCard;
