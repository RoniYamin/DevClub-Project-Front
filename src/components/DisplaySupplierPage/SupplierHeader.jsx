import {
  CardHeader,
  Avatar,
  Rating,
  Stack,
  Box
} from '@mui/material';

const SupplierHeader = () => {
  const name = 'DJ Avicii';
  const rank = 4.7; // example value

  return (
    <Stack
  direction="row"
  spacing={{ xs: 20, sm: 80, md: 120 }} 
  marginTop={10}
>
      <CardHeader 
       
        title="DJ Avicii"
        subheader="The best DJ you can imagine"
        titleTypographyProps={{ sx: { color: 'black', fontWeight: 'bold', fontSize: 50 } }}
        subheaderTypographyProps={{ sx: { color: 'gray', fontSize: 20 } }}
      />
      <Box paddingTop={3.5}> <Rating value={parseFloat(rank)} precision={0.1} readOnly /></Box>
       
    </Stack>
  );
};

export default SupplierHeader;
