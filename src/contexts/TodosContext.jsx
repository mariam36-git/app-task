import {createContext, useReducer, useContext, useEffect} from 'react';
import TodoReducer from '../reducers/TodoReducer';



export const TodosContext = createContext();

 const TodosProvider = ({children}) => {
    
 
     const initializer = () => {
  const storedTasks = localStorage.getItem("tasks");
  return storedTasks ? JSON.parse(storedTasks) : [];
  };


const [tasks, dispatch] = useReducer(TodoReducer, initializer());

    useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

    return (
        <TodosContext.Provider value={{ tasks, dispatch }}>
            {children}
        </TodosContext.Provider>
    );
};

export default TodosProvider;



const useTodos = () => useContext(TodosContext);

export { useTodos };