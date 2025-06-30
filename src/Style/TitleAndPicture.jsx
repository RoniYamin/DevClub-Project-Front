import { styled } from '@mui/material/styles';
import { Box, Avatar } from '@mui/material';

export const PictureWrapper = styled(Box)({
  width: '40vw',
  minWidth: '40vw',
  minHeight: '50vh',
  height: '50vh',
  marginTop: 16,
  borderRadius: 12,
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  position: 'relative',
});

export const UploadLabel = styled('label')({
  width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '1.25rem',
  backgroundColor: '#f0f0f0',
  color: '#333',
  borderRadius: 12,
  cursor: 'pointer',
  transition: 'background-color 0.3s',
  '&:hover': {
    backgroundColor: '#e0e0e0',
  },
});

export const StyledAvatar = styled(Avatar)({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});
