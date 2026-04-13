

import {useState}  from 'react';
import Button from '@mui/material/Button';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';

export default function EditModal({ open, setOpen, onConfirm, titleUpdated, descriptionUpdated }) {



    const [title, setTitle] = useState(titleUpdated);
    const [description, setDescription] = useState(descriptionUpdated);


    const handleClose = () => setOpen(false);
    
    

    

    const style = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 420,
        bgcolor: '#ffffff',
        borderRadius: '16px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15), 0 0 1px rgba(0, 0, 0, 0.1)',
        p: 4,
        border: 'none',
        };

  
  return (
    <>
     
            <Modal
                    open={open}
                    onClose={handleClose}
                    aria-labelledby="modal-modal-title"
                    aria-describedby="modal-modal-description"
                >
                    <Box sx={style}>
                        
                        <Box sx={{ width: 500, maxWidth: '100%' ,mt: 2 }}>
                            <TextField fullWidth label="Task" id="fullWidth" onChange={(e)=> setTitle(e.target.value)} value={title} />
                        </Box>
                        
                        
                        <Box sx={{ width: 500, maxWidth: '100%', mt: 2  }}>
                            <TextField fullWidth label="Description" id="fullWidth" onChange={(e)=> setDescription(e.target.value)} value={description} />
                        </Box>
                        
                        <Button onClick={handleClose}>
                            No
                        </Button>
                        <Button onClick={() => { handleClose(); onConfirm(title, description) }} autoFocus>
                            Yes
                        </Button>
                    </Box>
                </Modal>



    </>
  );
}
