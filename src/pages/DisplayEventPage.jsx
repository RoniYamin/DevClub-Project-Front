import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Container, Box, CircularProgress, Fade, Button } from "@mui/material";
import dayjs from "dayjs";

import party from "../assets/party.jpg";
import getEvent from "../service/getEvent";
import updateEvent from "../service/updateEvent";
import { joinEvent } from "../service/joinEvent.js";

import { invitationImageStyle } from "../Style/displayEvent/displayEvent";

import EventDetailsGrid from "../components/DisplayEventPage/EventDetailsGrid";
import EventDescription from "../components/DisplayEventPage/EventDescription";
import ImageUploader from "../components/DisplayEventPage/ImageUploader";
import TitleAndButtons from "../components/DisplayEventPage/TitleAndButtons";
import PersonAddIcon from "@mui/icons-material/PersonAdd";

import {
  useHandleChange,
  handleSaveEvent,
} from "../components/DisplayEventPage/functions.js";
import { validateEvent } from "../components/DisplayEventPage/validations.js";

import { useAuth } from "../context/AuthContext.jsx";

const DisplayEventPage = () => {
  const { eventId } = useParams();
  const { currentUser } = useAuth();

  const [event, setEvent] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [validLocation, setValidLocation] = useState("");
  const [errors, setErrors] = useState({});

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

  const handleChange = useHandleChange(isEditMode, setEvent);

  const imageUrl =
    event?.invitationPicture && event.invitationPicture.trim() !== ""
      ? event.invitationPicture
      : party;

  if (!event) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="60vh"
      >
        <CircularProgress size={48} thickness={4} sx={{ color: "#5AA3E0" }} />
      </Box>
    );
  }

  const isOwner = currentUser && event.host === currentUser.uid;

  return (
    <Fade in={!!event} timeout={500}>
      <Container maxWidth="lg" sx={{ pt: 14.5, pb: 4, mb: 4 }}>
        <TitleAndButtons
          title={event.title}
          isEditMode={isEditMode}
          isSaving={isSaving}
          handleSave={(...args) =>
            handleSaveEvent(...args, setErrors, validLocation)
          }
          setIsEditMode={setIsEditMode}
          event={event}
          eventId={eventId}
          setIsSaving={setIsSaving}
          handleChange={handleChange}
          validations={validateEvent}
          errors={errors}
        />

        <Box display="flex" flexDirection={{ xs: "column", md: "row" }} gap={4}>
          <Box textAlign={"left"}>
            <EventDetailsGrid
              event={event}
              isEditMode={isEditMode}
              handleChange={handleChange}
              errors={errors}
              setErrors={setErrors}
              setValidLocation={setValidLocation}
            />
          </Box>

          <Box sx={{ padding: 10 }}></Box>

          <Box flex={1}>
            {isEditMode ? (
              <ImageUploader
                currentImage={event.invitationPicture}
                onImageChange={(img) => handleChange("invitationPicture", img)}
                isEditMode={isEditMode}
              />
            ) : (
              <Box
                component="img"
                src={imageUrl}
                alt="Invitation"
                sx={{
                  ...invitationImageStyle,
                  width: "100%",
                  borderRadius: 3,
                }}
                onError={(e) => {
                  e.target.src = party;
                }}
              />
            )}
          </Box>
        </Box>

        <Box sx={{ pt: 15 }}>
          <EventDescription
            description={event.description}
            isEditMode={isEditMode}
            handleChange={handleChange}
          />
        </Box>

        {currentUser && !isOwner && (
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
              startIcon={<PersonAddIcon />}
              sx={{
                fontFamily: "Poppins",
                textTransform: "none",
                color: "#1565c0",
                boxShadow: "none",
                background: "none",
                fontSize: "1.2rem",
                transition: "color 0.2s ease",

                "&:hover": {
                  color: "#4d94e0",
                  background: "none",
                  boxShadow: "none",
                },
              }}
            >
              Join Event
            </Button>
          </Box>
        )}
      </Container>
    </Fade>
  );
};

export default DisplayEventPage;
