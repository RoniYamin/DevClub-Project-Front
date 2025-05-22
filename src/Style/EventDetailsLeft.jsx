import { styled } from '@mui/material/styles';
import { Box, Avatar } from '@mui/material';

export const PictureWrapper = styled(Box)({
  width: 300,
  height: 300,
  marginTop: 16,
  borderRadius: 12,
  overflow: 'hidden',
  boxShadow: '0 0 12px rgba(0,0,0,0.2)',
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
