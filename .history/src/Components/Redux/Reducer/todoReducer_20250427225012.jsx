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
          item.id === payload.id ? payload : item;
        }),
      };
    case ACTION.COMPLETED_TASK:
      return {
        ...state,
        allTask: state.allTask.map((item) => {
          if (item.id === payload) {
            return { ...item, isCompleted: true };
          }
          else{
            return {item}
          }
        }),
      };
    default:
      return { ...state };
  }
};

export default todoReducer;
