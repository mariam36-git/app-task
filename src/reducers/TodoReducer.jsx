import { v4 as uuidv4 } from 'uuid';


export default function TodoReducer(currentTasks, action) {
    switch (action.type) {
        case "added":{
            return [...currentTasks,
                {
                    id: uuidv4(),
                    title: action.payload.title,
                    description: action.payload.description,
                    completed: false
                }
            ];
        }
       
        case "deleted": {
            return currentTasks.filter(task => task.id !== action.payload.id);
            
        }
        case "updated": {
            return currentTasks.map(task => {
                if (task.id === action.payload.id) {
                    return { ...task, title: action.payload.title, description: action.payload.description };
                }
                return task;
            });
        }
        case "checked": {
            return currentTasks.map(task => {
                if (task.id === action.payload.id) {
                    return { ...task, completed: !task.completed };
                }
                return task;
            });
            
        }
        

        default:
            throw new Error(`Unknown action type: ${action.type}`);
    
    }
}