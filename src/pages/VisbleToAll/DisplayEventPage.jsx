import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Box, CircularProgress, Fade, Button } from "@mui/material";
import dayjs from "dayjs";
import PersonAddIcon from "@mui/icons-material/PersonAdd";

import party from "../../assets/party.jpg";
import getEvent from "../../service/event/getEvent.jsx";
import { joinEvent } from "../../service/event/joinEvent.js";

import {
  containerStyles,
  eventBoxStyles,
  emptyBoxStyles,
  imageStyles,
  descriptionBoxStyles,
  joinButtonStyles,
  loaderBoxStyles,
} from "../../Style/displayEvent/DisplayEventPage.styles.js";

import EventDetailsGrid from "../../components/DisplayEventPage/EventDetailsGrid.jsx";
import EventDescription from "../../components/DisplayEventPage/EventDescription.jsx";
import ImageUploader from "../../components/DisplayEventPage/ImageUploader.jsx";
import TitleAndButtons from "../../components/DisplayEventPage/TitleAndButtons.jsx";

import { useHandleChange, handleSaveEvent } from "../../components/DisplayEventPage/functions.js";
import { validateEvent } from "../../components/DisplayEventPage/validations.js";

import { useAuth } from "../../context/AuthContext.jsx";

const DisplayEventPage = () => {
  const { eventId } = useParams();
  const { currentUser } = useAuth();

  const [event, setEvent] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [validLocation, setValidLocation] = useState("");
  const [errors, setErrors] = useState({});

  const handleChange = useHandleChange(isEditMode, setEvent);

  useEffect(() => {
    let isMounted = true;
    window.scrollTo({ top: 0, behavior: "smooth" });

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

  if (!event) {
    return (
      <Box sx={loaderBoxStyles}>
        <CircularProgress size={48} thickness={4} sx={{ color: "#5AA3E0" }} />
      </Box>
    );
  }

  const imageUrl = event?.invitationPicture?.trim() ? event.invitationPicture : party;
  const isOwner = currentUser && event.host === currentUser.uid;

  return (
    <Fade in={!!event} timeout={500}>
      <Container maxWidth="lg" sx={containerStyles}>
        <TitleAndButtons
          title={event.title}
          isEditMode={isEditMode}
          isSaving={isSaving}
          handleSave={(...args) => handleSaveEvent(...args, setErrors, validLocation)}
          setIsEditMode={setIsEditMode}
          event={event}
          eventId={eventId}
          setIsSaving={setIsSaving}
          handleChange={handleChange}
          validations={validateEvent}
          errors={errors}
          currentUser={currentUser}
        />

        <Box sx={eventBoxStyles}>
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

          <Box sx={emptyBoxStyles}></Box>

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
                sx={{ ...imageStyles }}
                onError={(e) => {
                  e.target.src = party;
                }}
              />
            )}
          </Box>
        </Box>

        <Box sx={descriptionBoxStyles}>
          <EventDescription
            description={event.description}
            isEditMode={isEditMode}
            handleChange={handleChange}
          />
        </Box>

        {currentUser && !isOwner && !event.participants.includes(currentUser.uid) && (
          <Box mt={5} textAlign="center">
            <Button
              variant="contained"
              color="secondary"
              onClick={async () => {
                try {
                  await joinEvent(eventId, currentUser.uid, currentUser.email);
                  alert("You have successfully joined the event!");
                  setEvent((prev) => ({
                    ...prev,
                    participants: [...prev.participants, currentUser.uid],
                  }));
                } catch (err) {
                  if (err.response?.status === 409) {
                    alert("You are already registered for this event!");
                  } else {
                    alert("Failed to join the event.");
                  }
                }
              }}
              startIcon={<PersonAddIcon />}
              sx={joinButtonStyles}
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
