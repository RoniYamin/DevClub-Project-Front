import React, { useState } from "react";
import axios from "axios";
import { Box, Button } from "@mui/material";
import { FormBox } from "../Style/AddEvent";
import EventDetailsLeft from "../components/AddEvent/EventDetailsLeft";
import CreateEventStepper from "../components/AddEvent/CreateEventStepper";
import EventPrivacyAndType from "../components/AddEvent/EventPrivacyAndType";

const AddEvent = () => {
  const [title, setTitle] = useState("");
  const [picture, setPicture] = useState(null);
  const [date, setDate] = useState(null);
  const [location, setLocation] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [participants, setParticipants] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [eventType, setEventType] = useState('party');
  const [activeStep, setActiveStep] = useState(0);
  const [completed, setCompleted] = useState({});
  const [errors, setErrors] = useState({
    title: "",
    date: "",
    location: "",
  });

  const validateStep0 = () => {
  const newErrors = {};

  if (!title.trim()) {
    newErrors.title = "Title is required";
  }

  setErrors((prev) => ({ ...prev, ...newErrors }));
  return Object.keys(newErrors).length === 0;
};

const validateStep2 = () => {
  const newErrors = {};

  if (!date) {
    newErrors.date = "Date is required";
  } else if (date < new Date()) {
    newErrors.date = "Date cannot be in the past";
  }

  setErrors((prev) => ({ ...prev, ...newErrors }));
  return Object.keys(newErrors).length === 0;
};

const validateStep3 = () => {
  const newErrors = {};

  if (!location.trim()) {
    newErrors.location = "Location is required";
  }

  setErrors((prev) => ({ ...prev, ...newErrors }));
  return Object.keys(newErrors).length === 0;
};


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;
    try {
      const newEvent = {
        host: "6817b942bdec031463f32bcd",
        title,
        eventType: "birthday",
        invitationPicture: picture,
        date,
        location,
        description: "",
        participants,
        suppliers,
        budget: 0,
        visibility: isPublic ? "public" : "private",
      };

      const response = await axios.post(
        "http://localhost:3000/event",
        newEvent
      );
      console.log("Event created successfully:", response.data);
    } catch (error) {
      console.error(
        "Error creating event:",
        error.response?.data || error.message
      );
    }
  };

  const handleBack = () => {
    const newStep = activeStep - 1;
    const updatedCompleted = { ...completed };
    delete updatedCompleted[newStep];
    setCompleted(updatedCompleted);
    setActiveStep(newStep);
  };

  const handleComplete = () => {
  let isValid = true;

  if (activeStep === 0) isValid = validateStep0();
  else if (activeStep === 2) isValid = validateStep2();
  else if (activeStep === 3) isValid = validateStep3();

  if (!isValid) return;

  const newCompleted = {
    ...completed,
    [activeStep]: true,
  };
  setCompleted(newCompleted);

  if (activeStep < 4) {
    setActiveStep((prev) => prev + 1);
  }
};

  return (
    <Box sx={{ marginTop: "8vw", width: "75vw" }}>
      <CreateEventStepper
        activeStep={activeStep}
        setActiveStep={setActiveStep}
        completed={completed}
        setCompleted={setCompleted}
      />
      <FormBox component="form" noValidate autoComplete="off">
        <Box>
          {activeStep === 0 && (
            <Box sx={{ fontSize: "1.8vw", textAlign: "left", margin: "1vw" }}>
              Select the Invitation Picture You Would Like Your Event To Have &
              Name Your Event . . .
            </Box>
          )}

           {activeStep === 1 && (<Box>
            <Box sx={{ fontSize: "1.8vw", textAlign: "left", margin: "1vw" }}>
              What Kind Of Event Would You Like To Create ?
            </Box>
            <EventPrivacyAndType isPublic={isPublic}
                setIsPublic={setIsPublic}></EventPrivacyAndType>
                setEventType={setEventType}
            </Box>
          )}

          <Box marginTop={"18vw"} marginRight={"23vw"} display={'flex'}>
            <Button onClick={handleBack} disabled={activeStep === 0}>
              BACK
            </Button>
            <Button onClick={handleComplete}>
              {activeStep === 4 ? "Finish" : "NEXT"}
            </Button>
          </Box>
        </Box>

          <EventDetailsLeft
            title={title}
            setTitle={setTitle}
            picture={picture}
            setPicture={setPicture}
            errors={errors}
            activeStep={activeStep}
          />
        
      </FormBox>
    </Box>
  );
};

export default AddEvent;
