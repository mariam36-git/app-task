import { createContext, useState, useContext } from "react";
import SnackBar from '../SnackBar';



const ToastContext = createContext()




const ToastProvider = ({ children }) => {


  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  const handleOpenSnackBar = (message) => {
    setMessage(message);
    setOpen(true); 
  };
  
  const handleClose = (event, reason) => {
    if (reason === 'clickaway') return;
    setOpen(false);
  };

  return (
      <ToastContext.Provider value={{ handleOpenSnackBar }}> 
          <SnackBar open = {open} message = {message}  onClose={handleClose}/>
          {children}
      </ToastContext.Provider>
  )
}


export default ToastProvider;



export const useToast = () => useContext(ToastContext);








