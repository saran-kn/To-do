import { ACTION } from "../ActionCreator/ActionType";

const initialState = {
  allTask: [],
};

const todoReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case ACTION.SET_TASK:
      return { ...state, allTask: [...state.allTask, payload] };
    case ACTION.EDIT_TASK:
      return {
        ...state,
        allTask: state.allTask.map((item) => {
          return item.id === payload.id ? payload : item;
        }),
      };
    case ACTION.COMPLETED_TASK:
      return {
        ...state,
        allTask: state.allTask.map((item) => {
         return item.id === payload ? { ...item, isCompleted: true } : item ;
        }),
      };
    case ACTION.DELETE_TASK:
        return {
            ...state,
            allTask:state.allTask.filter((item)=>{
              return  item.id!==payload
            })
        }
      case ACTION.DELETE_ALL:
        return {...state,allTask:[]}
      case ACTION.DELETE_DONE:
        return {...state,allTask:state.allTask.filter((item)=>!item.isCompleted)}
    default:
      return { ...state };
  }
};

export default todoReducer;
