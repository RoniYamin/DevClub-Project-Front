import React, { useEffect, useState, useCallback } from "react";
import {
  Container,
  Typography,
  Box,
  Stack,
  IconButton,
} from "@mui/material";
import { useParams } from "react-router-dom";
import dayjs from "dayjs";
import getEvent from "../service/getEvent";
import updateEvent from "../service/updateEvent";
import {
  paperStyle,
  invitationImageStyle,
} from "../Style/displayEvent/displayEvent";
import EventDetailsGrid from "../components/DisplayEventPage/EventDetailsGrid";
import ImageUploader from "../components/DisplayEventPage/ImageUploader";
import party from "../assets/party.jpg";
import EditableField from "../components/DisplayEventPage/EditableField";

import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Close";

const DisplayEventPage = () => {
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

  return (
    <Container maxWidth="lg" sx={{ pt: 14.5, pb: 4, mb: 4 }}>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        mb={4}
      >
        <Typography
          variant="h4"
          sx={{
            fontFamily: "inherit",
            fontWeight: "900",
            letterSpacing: ".0.001px",
            color: "#5AA3E0",
            fontSize: { xs: "1.5rem", sm: "2.5rem" },
          }}
        >
          {event.title}
        </Typography>

        <Stack direction="row" spacing={1}>
          {isEditMode ? (
            <>
              <IconButton
                onClick={handleSave}
                disabled={isSaving}
                sx={{
                  color: "#5AA3E0",

                  backgroundColor: "transparent",
                  "&:hover": {
                    backgroundColor: "rgba(76, 17, 52, 0.1)",
                  },
                }}
              >
                <SaveIcon />
              </IconButton>
              <IconButton
                onClick={() => setIsEditMode(false)}
                sx={{
                  color: "#5AA3E0",
                  backgroundColor: "transparent",
                  "&:hover": {
                    backgroundColor: "rgba(90,163,224,0.1)",
                  },
                }}
              >
                <CancelIcon />
              </IconButton>
            </>
          ) : (
            <IconButton
              onClick={() => setIsEditMode(true)}
              sx={{
                color: "#5AA3E0",
                backgroundColor: "transparent",
                "&:hover": {
                  backgroundColor: "rgba(90,163,224,0.1)",
                },
              }}
            >
              <EditIcon />
            </IconButton>
          )}
        </Stack>
      </Stack>

      <Box display="flex" flexDirection={{ xs: "column", md: "row" }} gap={4}>
        <Box textAlign={"left"}>
          <EventDetailsGrid
            event={event}
            isEditMode={isEditMode}
            handleChange={handleChange}
          />

          <Typography
            variant="h4"
            sx={{
              fontFamily: "inherit",
              fontWeight: "900",
              letterSpacing: ".0.001px",
              color: "#5AA3E0",
              mb: 1.5,
              fontSize: { xs: "1rem", sm: "2rem" },
            }}
          >
            Description
          </Typography>

          <EditableField
            value={event.description || '-'}
            fieldName="description"
            onChange={handleChange}
            isEditMode={isEditMode}
            multiline
           sx={{
              mt: 2,
              textAlign: "left",
              fontFamily: "Poppins",
              fontSize: "1rem",
              color: "#4A4A4A",
            }}
          />
        </Box>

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
    </Container>
  );
};

export default DisplayEventPage;
