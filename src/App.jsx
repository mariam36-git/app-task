import './App.css';

import { useState, useMemo,  }  from 'react';



import Task from './Task';




import { styled } from '@mui/material/styles';
import { createTheme, ThemeProvider } from "@mui/material/styles";



import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';

import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Stack from '@mui/material/Stack';

import Button from '@mui/material/Button';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';



import { useToast} from './contexts/ToastContext';
import { useTodos } from './contexts/TodosContext';



const theme = createTheme({
  typography: {
    fontFamily: ["Roboto"]
  },
});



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



const Item = styled(Paper)(({ theme }) => ({
  textAlign: 'center',
  minHeight: '200px',
  width: '200px',
  display: 'flex',
  flexDirection: 'column',
  

}));




function App() {

 
  //Toast , Todos
  const { handleOpenSnackBar } = useToast();
  const { tasks, dispatch } = useTodos();



    //Modal
    const [open, setOpen] = useState(false);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    

    // Toggle button
    const [alignment, setAlignment] = useState('all');
    const filteredTasks = useMemo(() => {
      if (alignment === 'done') return tasks.filter(t => t.completed);
      if (alignment === 'not-done') return tasks.filter(t => !t.completed);
      return tasks;
    }, [tasks, alignment]);






  
  const handleChange = (event, newAlignment) => {
    setAlignment(newAlignment);
  };



    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    
  


const handleTask = () => {
   dispatch({ type: "added", payload: { title, description } });
      setTitle("");
      setDescription("");
      handleClose();
      handleOpenSnackBar("Task added successfully !");
  };


  
      
  
const handleCheck = (id) => {
  dispatch({ type: "checked", payload: { id } });
   handleOpenSnackBar("Task status updated successfully !");
};
  

  const handleDelete = (id) => {
    dispatch({ type: "deleted", payload: { id } });
    handleOpenSnackBar("Task deleted successfully !");
  };

  const handleEdit = (id, newTitle, newDescription) => {
    dispatch({ type: "updated", payload: { id, title: newTitle, description: newDescription } });
    handleOpenSnackBar("Task updated successfully !");
};







  return (

    <ThemeProvider theme={theme}>
   
      <Box sx={{  minHeight: '100vh', width: '100vw', display: 'flex', flexDirection: 'column',  justifyContent: 'flex-start',  alignItems: 'center', paddingTop: 5 }}>




        <Box sx={{display: 'flex', flexDirection: 'column',justifyContent: 'center',alignItems: 'center',padding: 2, width: '100%', }}>
          <ToggleButtonGroup sx={{ backgroundColor: "#f0f0f0" }} value={alignment} exclusive onChange={handleChange} aria-label="Platform" >
            <ToggleButton value="all">All</ToggleButton>
            <ToggleButton value="done">Done</ToggleButton>
            <ToggleButton value="not-done">Not done</ToggleButton>
          </ToggleButtonGroup>



          {tasks.length > 0 ? (
            <Grid container spacing={3} sx={{ maxWidth: 'lg', mt: 2 }} >
              {filteredTasks.map((task) => (
              <Grid  key={task.id} xs={12} sm={6} md={4} display="flex">
                <Item style={{ backgroundColor: task.completed ? '#061d3d' : '#fad1d9', color: task.completed ? '#dce1dc' : '#061d3d' }}>
                  <Task task={task} handleCheck={handleCheck} handleDelete={handleDelete} handleEdit={handleEdit} />
                </Item>
              </Grid>
              ))}
            </Grid>) :(
            <Typography variant="h5" sx={{ mt: 4, backgroundColor : '#fad1d9', p : 2, color : '#061d3d', borderRadius: 4 ,position : 'absolute' , top : '50%' , left : '50%' , transform : 'translate(-50%, -50%)' }}>
              No tasks to display
            </Typography>)
          }  
        </Box>





      </Box>




      <Stack direction="row" spacing={2} sx={{ position: 'fixed', top: 20, right: 20, zIndex: 1000 }}>
          <Button onClick={handleOpen} variant="contained">add task</Button>
      </Stack>

       


      <Modal open={open} onClose={handleClose} aria-labelledby="modal-modal-title" aria-describedby="modal-modal-description">
          <Box sx={style}>
              
              <Box sx={{ width: 500, maxWidth: '100%' ,mt: 2 }}>
                  <TextField fullWidth label="Task" id="fullWidth" onChange={(e)=> setTitle(e.target.value)} value={title} />
              </Box>
              
              
              <Box sx={{ width: 500, maxWidth: '100%', mt: 2  }}>
                  <TextField fullWidth label="Description" id="fullWidth" onChange={(e)=> setDescription(e.target.value)} value={description} />
              </Box>
              <Button variant="contained" sx={{ mt: 2 }} onClick={handleTask} disabled={!title.trim()}>Save</Button>
          </Box>
      </Modal>


            

                
      
      

    </ThemeProvider>
  )
}

export default App













  // const tasksList = [
  //   {
  //     id: uuidv4(),
  //     title: "Read 3 books",
  //     description: "Finish before the end of the month",
  //     completed: false
  //   },
  //   {
  //     id: uuidv4(),
  //     title: "Go for a run",
  //     description: "Run 5 kilometers in the morning",
  //     completed: true
  //   },
  //   {
  //     id: uuidv4(),
  //     title: "Buy groceries",
  //     description: "Milk, eggs, bread, and fruits",
  //     completed: false
  //   },
  //   {
  //     id: uuidv4(),
  //     title: "Call mom",
  //     description: "Check in and catch up",
  //     completed: true
  //   },
  //   {
  //     id: uuidv4(),
  //     title: "Finish project report",
  //     description: "Due by the end of the week",
  //     completed: false  
  //   },
  // ];


