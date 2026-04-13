import Snackbar from '@mui/material/Snackbar';





export default function SnackBar({open, message, onClose}) {

  return (

    <Snackbar
      open={open}
      autoHideDuration={2000}
      onClose={onClose}
      message={message}
    
      ContentProps={{
        sx: {
          color: '#2e7d32', 
          backgroundColor: '#ffffff',          
        }
      }}
    />

  );
}