import * as React from "react";
import { Card, CardHeader, CardMedia, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import party from "../../assets/party.jpg";

const EventCard = ({ _id, title, date, invitationPicture }) => {
  const navigate = useNavigate();

  return (
    <Card
      sx={{
        width: {
          xs: "90vw",
          sm: "40vw",
          md: "30vw",
          lg: "22vw",
          xl: "18vw",
        },
        maxWidth: 550,
        minWidth: 250,
        flexShrink: 1,
        display: "flex",
        flexDirection: "column",
        transition: "all 0.3s ease",
        borderRadius: 5,
        boxShadow: "0.5px 0.5px 25px #ddd",
        "&:hover": {
          backgroundColor: "#f5f5f5",
          cursor: "pointer",
          boxShadow: "0.2px 0.2px 20px #bcc",
        },
      }}
      onClick={() => navigate(`/event/${_id}`)}
    >
      <CardMedia
        component="img"
        height="300"
        image={invitationPicture || party}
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
            <CalendarTodayIcon sx={{ verticalAlign: "middle", mr: 1 }} />
            {new Date(date).toLocaleDateString("en-GB")}
          </Typography>
        }
        subheader={title}
        subheaderTypographyProps={{
          sx: {
            fontFamily: "sans-serif",
            fontWeight: 900,
            fontSize: "1.5rem",
            color: "#5AA3E0",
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
