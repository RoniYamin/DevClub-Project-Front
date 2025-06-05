import LocationAutocomplete from "./LocationAutocomplete";
import { SwitchContainer, CustomSwitch } from "../../Style/EventDetailsRight";
import { Box, Typography } from "@mui/material";
import SupplierSelectorContainer from "./SupplierSelectorContainer";
import { DateTimePicker } from "@mui/x-date-pickers";
import { StyledTextField } from "../../Style/AddEvent";
import {
  StyledCard,
  FormBox,
  Column,
  Title,
  StyledButton,
} from "../../Style/AddEvent";

const EventDetailsRight = (props) => {
  return (
    <>
      <Box display="flex" flexDirection="column" gap={3}>
        <Box marginBottom={3}>
          <SwitchContainer>
            <Typography
              variant="body1"
              sx={{
                mr: 1,
                fontFamily: "Poppins",
                fontWeight: 300,
                color: props.isPublic ? "#aaa" : "#1565c0",
              }}
            >
              Private
            </Typography>

            <CustomSwitch
              checked={props.isPublic}
              onChange={(e) => props.setIsPublic(e.target.checked)}
            />

            <Typography
              variant="body1"
              sx={{
                ml: 1,
                fontFamily: "Poppins",
                fontWeight: 300,
                color: props.isPublic ? "#1565c0" : "#aaa",
              }}
            >
              Public
            </Typography>
          </SwitchContainer>
        </Box>
        <LocationAutocomplete
          location={props.location}
          setLocation={props.setLocation}
          error={Boolean(props.errors?.location)}
          helperText={props.errors?.location}
        />

        <DateTimePicker
          label="Event Date"
          value={props.date}
          onChange={(newValue) => props.setDate(newValue)}
          ampm={false}
          enableAccessibleFieldDOMStructure={false}
          slots={{
            textField: StyledTextField,
          }}
          slotProps={{
            textField: {
              error: Boolean(props.errors?.date),
              helperText: props.errors?.date,
            },
          }}
        />

        <SupplierSelectorContainer
          selectedSuppliers={props.suppliers}
          setSelectedSuppliers={props.setSuppliers}
        ></SupplierSelectorContainer>
      </Box>
    </>
  );
};

export default EventDetailsRight;
