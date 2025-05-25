import LocationAutocomplete from './LocationAutocomplete';
import { SwitchContainer, CustomSwitch,} from '../../Style/EventDetailsRight';
import { Box, Typography,} from '@mui/material';
import SupplierSelectorContainer from './SupplierSelectorContainer'

const EventDetailsRight = (props) => {
  return (
    <>
      <LocationAutocomplete
        location={props.location}
        setLocation={props.setLocation}
        error={Boolean(props.errors?.location)}
        helperText={props.errors?.location}
      />
      
      <SupplierSelectorContainer selectedSuppliers={props.suppliers} setSelectedSuppliers={props.setSuppliers}></SupplierSelectorContainer>

      <Box display="flex" alignItems="center" justifyContent="center" mt={2}>
        <SwitchContainer>
          <Typography variant="body1" sx={{ mr: 1, fontFamily: 'Poppins' , fontWeight: 0.1 , color:'#aaa'}}>Private</Typography>
          <CustomSwitch
            checked={props.isPublic}
            onChange={(e) => props.setIsPublic(e.target.checked)}
          />
          <Typography variant="body1" sx={{ ml: 1, fontFamily: 'Poppins',  fontWeight: 0.1,  color:'#aaa' }}>Public</Typography>
        </SwitchContainer>
      </Box>
    </>
  );
};

export default EventDetailsRight;
