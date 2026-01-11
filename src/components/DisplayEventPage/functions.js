import { useEffect, useCallback } from "react";
import dayjs from "dayjs";
import getEvent from "../../service/event/getEvent.jsx";
import updateEvent from "../../service/event/updateEvent.jsx";
import { validateEvent } from "../DisplayEventPage/validations.js";
import axios from "axios";

export function useHandleChange(isEditMode, setEvent) {
  return useCallback(
    (field, value) => {
      if (!isEditMode) return;

      setEvent((prevEvent) => ({
        ...prevEvent,
        [field]: value,
      }));
    },
    [isEditMode, setEvent]
  );
}

export function useFetchEvent(eventId, onEventLoaded) {
  useEffect(() => {
    let isMounted = true;

    const fetchEvent = async () => {
      try {
        const res = await getEvent(eventId);
        if (isMounted) {
          const eventWithParsedDate = {
            ...res.data,
            date: dayjs(res.data.date),
          };
          onEventLoaded(eventWithParsedDate);
        }
      } catch (err) {
        console.error("Failed to load event", err);
      }
    };

    fetchEvent();
    return () => {
      isMounted = false;
    };
  }, [eventId, onEventLoaded]);
}

export async function handleSaveEvent(
  event,
  eventId,
  setIsSaving,
  setIsEditMode,
  setErrors,
  validLocation,
  originalLocation
) {
  if (!event) return;

  const newErrors = {};

  if (!event.title || event.title.trim() === "") {
    newErrors.title = "Title is required.";
  } else if (event.title.trim().length < 2) {
    newErrors.title = "Title must be at least 2 characters.";
  }

  const locationUnchanged = event.location === originalLocation;
  const locationSelectedFromAutocomplete = event.location === validLocation;

  if (
    !event.location ||
    (!locationUnchanged && !locationSelectedFromAutocomplete)
  ) {
    newErrors.location = "Please select a valid location from the list.";
  }

  if (!event.eventType || event.eventType.trim() === "") {
    newErrors.eventType = "Event type is required.";
  }

  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
  }

  setIsSaving(true);
  try {
    await updateEvent(eventId, {
      ...event,
      date: event.date.toISOString(),
    });
    console.log("Event updated successfully!");
    setIsEditMode(false);
  } catch (err) {
    console.error("Save failed", err);
    alert("Failed to save changes. (Not Your Event)");
  } finally {
    setIsSaving(false);
  }
}
