import dayjs from "dayjs";

export function validateEvent(event, validLocation, originalLocation) {
  const errors = {};

  if (!event.title || event.title.trim() === "") {
    errors.title = "Title is required.";
  } else if (event.title.trim().length < 2) {
    errors.title = "Title must be at least 2 characters.";
  }

  if (!event.eventType || event.eventType.trim() === "") {
    errors.eventType = "Event type is required.";
  }

  const isLocationValid =
    event.location === originalLocation || event.location === validLocation;

  if (!event.location || !isLocationValid) {
    errors.location = "Please select a valid location from the list.";
  }

  if (!event.date || !dayjs(event.date).isValid()) {
    errors.date = "Invalid date.";
  } else if (dayjs(event.date).isBefore(dayjs())) {
    errors.date = "Date must be in the future.";
  }

  return errors;
}
