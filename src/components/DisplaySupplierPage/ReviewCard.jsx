import {
  Avatar,
  Box,
  Rating,
  Stack,
  Typography
} from '@mui/material';

const ReviewCard = ({ user = 'User', description = '', rank = 0 }) => {
  return (
    <Box
      sx={{
        maxWidth: 300,
        margin: 'auto',
        padding: 2,
        border: '1px solid #ccc',
        borderRadius: 2,
        boxShadow: 2,
        textAlign: 'center'
      }}
    >
      <Stack spacing={1} alignItems="center">
        {/* Use first letter of user name in Avatar */}
        <Avatar sx={{ bgcolor: '#3f51b5' }}>
          {user?.[0]?.toUpperCase() || 'U'}
        </Avatar>

        <Typography sx={{ fontWeight: 'bold', fontSize: 24, color: 'black' }}>
          {user}
        </Typography>

        <Typography sx={{ fontSize: 16, color: 'gray' }}>
          {description}
        </Typography>

        <Rating value={parseFloat(rank)} precision={0.1} readOnly />
      </Stack>
    </Box>
  );
};

export default ReviewCard;
