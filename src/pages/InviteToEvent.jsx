import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Title, StyledButton } from "../Style/AddEvent";
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import LoginDialog from "../components/InviteToEvent/LoginDialog.jsx"; 

const InviteToEvent = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/event/${eventId}`);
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
    <div style={{ padding: '6rem', color: 'black' }}>
      <Box display={'flex'} flexDirection={'column'} alignItems={'center'}>
        {event ? (
          <Title sx={{ fontSize: "2.5rem" }}>
            Join '{event.title || "No title found"}'
          </Title>
        ) : (
          <Title>Loading event...</Title>
        )}

        {event && (
          <img
            src={event.invitationPicture}
            alt="Event"
            style={{
              width: "100%",
              maxHeight: "400px",
              objectFit: "cover",
              borderRadius: "12px",
              marginTop: "1rem"
            }}
          />
        )}

        <Typography
          sx={{
            fontFamily: "Poppins",
            fontWeight: 400,
            fontSize: "1.4rem",
            paddingBottom: "1rem",
            marginTop: 3,
            color: "black",
          }}
        >
          How would you like to join?
        </Typography>

        <Stack gap={3} display="flex" flexDirection="row" marginTop={1}>
          <StyledButton onClick={() => navigate("/eventAssistant")}>
            Join With Google
          </StyledButton>
          <StyledButton onClick={() => setOpenDialog(true)}>
            Log In And Join
          </StyledButton>
        </Stack>

        <LoginDialog
          open={openDialog}
          onClose={() => setOpenDialog(false)}
          onSubmit={handleJoinSubmit}
        />
      </Box>
    </div>
  );
};

export default InviteToEvent;
