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
