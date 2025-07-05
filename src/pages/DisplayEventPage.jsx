import React, { useEffect, useState, useCallback } from "react";
import {
  Container,
  Typography,
  Button,
  Grid,
  Paper,
  Box,
  Stack,
} from "@mui/material";
import { useParams } from "react-router-dom";
import dayjs from "dayjs";
import getEvent from "../service/getEvent";
import updateEvent from "../service/updateEvent";
import {joinEvent} from "../service/joinEvent.js";
import {
  paperStyle,
  invitationImageStyle,
  editCancelButtonStyle,
} from "../Style/displayEvent/displayEvent";

import EventDetailsGrid from "../components/DisplayEventPage/EventDetailsGrid";
import ImageUploader from "../components/DisplayEventPage/ImageUploader";
import party from "../assets/party.jpg";

import { useAuth } from "../context/AuthContext.jsx";

const DisplayEventPage = () => {
  const { currentUser } = useAuth();
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchEvent = async () => {
      try {
        const res = await getEvent(eventId);
        if (isMounted) {
          setEvent({
            ...res.data,
            date: dayjs(res.data.date),
          });
        }
      } catch (err) {
        console.error("Failed to load event", err);
      }
    };

    fetchEvent();

    return () => {
      isMounted = false;
    };
  }, [eventId]);

  const handleChange = useCallback(
    (field, value) => {
      if (!isEditMode) return;
      setEvent((prev) => ({
        ...prev,
        [field]: value,
      }));
    },
    [isEditMode]
  );

  const handleSave = async () => {
    if (!event) return;
    setIsSaving(true);
    try {
      await updateEvent(eventId, {
        ...event,
        date: event.date.toISOString(),
      });
      alert("Event updated successfully!");
      setIsEditMode(false);
    } catch (err) {
      console.error("Save failed", err);
      alert("Failed to save changes.");
    } finally {
      setIsSaving(false);
    }
  };

  const imageUrl =
    event?.invitationPicture && event.invitationPicture.trim() !== ""
      ? event.invitationPicture
      : party;

  if (!event) return <Typography>Loading...</Typography>;

  const isOwner = currentUser && event.host === currentUser.uid;

  return (
    <Container maxWidth="md" sx={{ mt: 14.5, mb: 4 }}>
      <Paper elevation={6} sx={paperStyle}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          mb={4}
        >
          <Typography
            variant="h4"
            sx={{
              fontFamily: "inherit",
              fontWeight: "900",
              letterSpacing: ".0.001px",
              color: "#5AA3E0",
              textDecoration: "none",
              fontSize: { xs: "2rem", sm: "2.5rem" },
            }}
          >
            Event Details
          </Typography>

          {isOwner && (
            <Button
              variant={isEditMode ? "outlined" : "contained"}
              color={isEditMode ? "secondary" : "primary"}
              onClick={() => setIsEditMode((prev) => !prev)}
              sx={editCancelButtonStyle}
            >
              {isEditMode ? "Cancel" : "Edit"}
            </Button>
          )}
        </Stack>

        <Box mb={5} textAlign="center">
          {isEditMode ? (
            <ImageUploader
              currentImage={event.invitationPicture}
              onImageChange={(img) => handleChange("invitationPicture", img)}
              isEditMode={isEditMode}
              sx={{ invitationImageStyle }}
            />
          ) : (
            <Box
              component="img"
              src={imageUrl}
              alt="Invitation"
              sx={invitationImageStyle}
              onError={(e) => {
                e.target.src = party;
              }}
            />
          )}
        </Box>

        <EventDetailsGrid
          event={event}
          isEditMode={isEditMode}
          handleChange={handleChange}
        />

        {currentUser && (
          <Box mt={5} textAlign="center">
            <Button
              variant="contained"
              color="secondary"
              onClick={async () => {
                try {
                  await joinEvent(eventId, currentUser.uid, currentUser.email);
                  alert("You have successfully joined the event!");
                } catch (err) {
                  if (err.response && err.response.status === 409) {
                    alert("You are already registered for this event!");
                  } else {
                    alert("Failed to join the event.");
                  }
                }
              }}
              sx={{
                fontFamily: "inherit",
                fontWeight: 900,
                fontSize: "1.2rem",
                borderRadius: 12,
              }}
            >
              Join Event
            </Button>
          </Box>
        )}

        {isEditMode && (
          <Box mt={5} textAlign="center">
            <Button
              variant="contained"
              color="primary"
              onClick={handleSave}
              disabled={isSaving}
              sx={{
                fontFamily: "inherit",
                fontWeight: 900,
                fontSize: "1.2rem",
                borderRadius: 12,
                backgroundColor: "#5AA3E0",
              }}
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default DisplayEventPage;
