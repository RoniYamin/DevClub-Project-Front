import {
  Rating,
  Stack,
  Box,
  Typography,
  IconButton,
  TextField
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import { useState } from 'react';

const SupplierHeader = () => {
  const [moveRight, setMoveRight] = useState(false);
  const [title, setTitle] = useState("Dj Avicii");
  const [description, setDescription] = useState("The best DJ");
  const [supplier, setSupplier] = useState({});
  const [editMode, setEditMode] = useState(false);


  const name = 'DJ Avicii';
  const rank = 4.7; // example value

  const fetchSupplier = async () =>
  {
    try{
      const response = await axios.get("http://localhost:3000/api/supplier/682a3f79aca3f1f66a003378");
      setSupplier(response.data.supplier);
      setTitle(supplier.supplierType)
      setDescription(supplier.description)
    }
    catch{
      console.error('Failed to fetch events:', error);
    }
  };

  fetchSupplier();

  const handleEditClick = () => {
    setMoveRight(prev => !prev);
    setEditMode(prev => !prev);

  };

  return (
    <Stack
      direction="row"
      spacing={{ xs: 20, sm: 80, md: 120 }}
      marginTop={10}
    >
      <Box>
        <Box display="flex" alignItems="center" gap={2}>
          { !editMode && <Typography sx={{ color: 'black', fontWeight: 'bold', fontSize: 50 }}>
            {title}
          </Typography>}

          {editMode &&  <TextField 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            variant="standard"
            InputProps={{
              sx: {
                fontSize: 50,
                fontWeight: 'Bold'
                
              },

            }}
          />}
          <IconButton
            onClick={handleEditClick}
            sx={{
              backgroundColor: 'white',
              color: 'black',
              '&:hover': {
                backgroundColor: '#f0f0f0',
              },
              width: 40,
              height: 40,
              transition: 'transform 0.3s ease',
              transform: moveRight ? 'translateX(8px)' : 'translateX(0px)',
            }}
            aria-label="edit"
          >
            <EditIcon sx={{ width: 30, height: 30 }} />
          </IconButton>
        </Box>

       {!editMode &&  <Typography sx={{ color: 'black', fontSize: 20, mt: 1 }}>
          {description}
        </Typography>}
        {editMode &&  <TextField 
            value={description}
            onChange={(e) => setTitle(e.target.value)}
            variant="standard"
            InputProps={{
              sx: {
                fontSize: 20,
              },

            }}
          />}
      </Box>

      <Box paddingTop={3.5}>
        <Rating value={parseFloat(rank)} precision={0.1} readOnly />
      </Box>
    </Stack>
  );
};

export default SupplierHeader;
