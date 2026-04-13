import { useState} from 'react';
import DeleteModal from './DeleteModal';
import EditModal from './EditModal';


import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';  

import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import DeleteIcon from '@mui/icons-material/Delete';


import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import EditIcon from '@mui/icons-material/Edit';

  

export default function Task({task, handleCheck, handleDelete, handleEdit}) {
    const [openDelete, setOpenDelete] = useState(false);
    const [openEdit, setOpenEdit] = useState(false);

    return (
        <>
            {/* 1. Le conteneur principal doit avoir une hauteur (ex: 100% ou fixe) */}
            <Box sx={{ 
                borderRadius: '16px', 
                padding: 4, 
                height: '100%', // Crucial pour que le flex fonctionne
                display: 'flex', 
                flexDirection: 'column' 
            }}>

                {/* 2. Ce Box va prendre tout l'espace disponible (flexGrow: 1) */}
                <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h5">
                        {task.title}
                    </Typography>
                        
                    <Typography variant="h6" sx={{ mt: 2 }}>
                        {task.description}
                    </Typography>
                </Box>

                {/* 3. Ce Stack restera donc naturellement tout en bas */}
                <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                    <IconButton aria-label="delete" color="error" onClick={() => setOpenDelete(true)}>
                        <DeleteIcon />
                    </IconButton>
                
                    <IconButton color="primary" onClick={() => setOpenEdit(true)}>
                        <EditIcon />
                    </IconButton>

                    <IconButton color="success" onClick={() => handleCheck(task.id)}>
                        <CheckCircleIcon />
                    </IconButton>
                </Stack>
            </Box>

            <DeleteModal open={openDelete} setOpen={setOpenDelete} onConfirm={() => handleDelete(task.id)} />
            <EditModal 
                open={openEdit} 
                setOpen={setOpenEdit} 
                onConfirm={(newTitle, newDesc) => handleEdit(task.id, newTitle, newDesc)} 
                titleUpdated={task.title} 
                descriptionUpdated={task.description} 
            />
        </>
    );
}