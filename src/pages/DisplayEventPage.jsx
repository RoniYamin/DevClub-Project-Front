import React, { useState } from "react";
import { useParams } from "react-router-dom";
import party from "../assets/party.jpg";

import { Container, Box, CircularProgress, Fade } from "@mui/material";

import { invitationImageStyle } from "../Style/displayEvent/displayEvent";
import EventDetailsGrid from "../components/DisplayEventPage/EventDetailsGrid";
import ImageUploader from "../components/DisplayEventPage/ImageUploader";
import EventDescription from "../components/DisplayEventPage/EventDescription";
import TitleAndButtons from "../components/DisplayEventPage/TitleAndButtons";

import {
  useFetchEvent,
  useHandleChange,
  handleSaveEvent,
} from "../components/DisplayEventPage/functions.js";
import { validateEvent } from "../components/DisplayEventPage/validations.js";

const DisplayEventPage = () => {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [validLocation, setValidLocation] = useState("");
  const [errors, setErrors] = useState({});

  useFetchEvent(eventId, setEvent);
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
                description={event.description}
                handleChange={handleChange}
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
      </Container>
    </Fade>
  );
};

export default DisplayEventPage;
