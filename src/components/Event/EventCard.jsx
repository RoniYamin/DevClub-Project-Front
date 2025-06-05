import * as React from "react";
import { styled } from "@mui/material/styles";
import {
  Card,
  CardHeader,
  CardMedia,
  CardContent,
  CardActions,
  Collapse,
  Avatar,
  IconButton,
  Typography,
  Chip,
  Stack,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";

const EventCard = ({ _id, title, date, invitationPicture }) => {
  const handleExpandClick = () => setExpanded(!expanded);
  const navigate = useNavigate();

  return (
    <Card
      sx={{
        maxWidth: 550,
        width: 550,
        display: "flex",
        flexDirection: "column",
        transition:
          "background-color 0.3s ease, width 0.3s ease, max-width 0.3s ease, box-shadow 0.3s ease.",
        borderRadius: 5,
        boxShadow: "none",
        "&:hover": {
          backgroundColor: "#f5f5f5",
          cursor: "pointer",
          boxShadow: " 0.2px 0.2px 20px #ddd",
        },
      }}
      onClick={() => navigate(`/event/${_id}`)}
    >
      <CardMedia
        component="img"
        height="300"
        image={invitationPicture}
        alt="Event image"
      />

      <CardHeader
        title={
          <Typography
            variant="body1"
            fontFamily={"Poppins"}
            fontWeight={400}
            fontSize={"1.2rem"}
            color={"#4A4A4A"}
          >
            <CalendarTodayIcon></CalendarTodayIcon>{" "}
            {new Date(date).toLocaleDateString("en-GB")}
          </Typography>
        }
        subheader={title}
        subheaderTypographyProps={{
          sx: {
            fontFamily: "sans-serif",
            fontWeight: 900,
            fontSize: "1.5rem",
            color: "#5AA3E0 ",
          },
        }}
        titleTypographyProps={{
          sx: {
            fontFamily: "Poppins",
            fontWeight: 400,
            fontSize: "1.2rem",
          },
        }}
      />
    </Card>
  );
};

export default EventCard;
