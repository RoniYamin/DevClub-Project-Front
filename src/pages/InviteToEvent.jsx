import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Title } from "../Style/AddEvent";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import LoginDialog from "../components/InviteToEvent/LoginDialog.jsx";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import CelebrationIcon from "@mui/icons-material/Celebration";
import LocationOnIcon from "@mui/icons-material/LocationOn";

const textStyle = {
  fontFamily: "Poppins",
  fontSize: {
    xs: "0.95rem",
    sm: "1.05rem",
    md: "1.2rem",
  },
  color: "#4A4A4A",
  textAlign: "center",
};

const InviteToEvent = () => {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/event/${eventId}`
        );
        setEvent(response.data);
      } catch (err) {
        console.error("Failed to fetch event:", err);
      }
    };

    if (eventId) fetchEvent();
  }, [eventId]);

  const handleJoinSubmit = (formData) => {
    console.log("Joining with:", formData);
  };

  return (
    <Box
      sx={{
        px: 2,
        pt: "6rem",
        pb: 4,
        color: "black",
        maxWidth: "900px",
        mx: "auto",
      }}
    >
      <Box display="flex" flexDirection="column" alignItems="center">
        <Title
          sx={{
            fontSize: {
              xs: "1.6rem",
              sm: "1.8rem",
              md: "2rem",
            },
            textAlign: "center",
          }}
        >
          {event
            ? `Join '${event.title || "No title found"}'`
            : "Loading event..."}
        </Title>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
            mt: 2,
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          {event?.date && (
            <Typography sx={textStyle}>
              <CalendarTodayIcon sx={{ verticalAlign: "middle", mr: 1 }} />
              {new Date(event.date).toLocaleDateString("en-GB")}
            </Typography>
          )}

          {event?.eventType && (
            <Typography sx={textStyle}>
              <CelebrationIcon sx={{ mr: 1, verticalAlign: "middle" }} />
              {event.eventType.replace(/^\w/, (c) => c.toUpperCase())}
            </Typography>
          )}

          {event?.location && (
            <Typography sx={textStyle}>
              <LocationOnIcon sx={{ mr: 1, verticalAlign: "middle" }} />
              {event.location}
            </Typography>
          )}
        </Box>

        {event?.invitationPicture && (
          <Box
            sx={{
              position: "relative",
              width: "100%",
              aspectRatio: "16/9",
              mt: 3,
              borderRadius: "12px",
              overflow: "hidden",
            }}
          >
            <Box
              component="img"
              src={event.invitationPicture}
              alt="Event"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
            <Button
              variant="contained"
              size="medium"
              onClick={() => setOpenDialog(true)}
              sx={{
                position: "absolute",
                bottom: 12,
                right: 12,
                borderRadius: "999px",
                px: 3,
                fontSize: "1rem",
                textTransform: "none",
                fontFamily: "Poppins",
                backgroundColor: "#5AA3E0",
                boxShadow: 3,
                transition: "background-color 0.3s",
                "&:hover": {
                  backgroundColor: "#4A92CA",
                },
              }}
            >
              Join
            </Button>
          </Box>
        )}

        {event?.description && (
          <Typography
            sx={{
              ...textStyle,
              fontSize: {
                xs: "1rem",
                sm: "1.05rem",
                md: "1.1rem",
              },
              mt: 3,
              maxWidth: "95%",
            }}
          >
            {event.description}
          </Typography>
        )}

        <LoginDialog
          open={openDialog}
          onClose={() => setOpenDialog(false)}
          eventId={eventId} 
        />
      </Box>
    </Box>
  );
};

export default InviteToEvent;
