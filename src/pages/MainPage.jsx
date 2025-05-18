
import EventContainer from "../components/MainPage/EventContainer"
import SupplierContainer from "../components/MainPage/SupplierContainer"
import Box from '@mui/material/Box';

const MainPage = () => {

    return(
        <>
          <Box sx={{ mt: 8, px: 2 }}> <EventContainer/></Box>
           
            <SupplierContainer/>
        </>
    )
}

export default MainPage