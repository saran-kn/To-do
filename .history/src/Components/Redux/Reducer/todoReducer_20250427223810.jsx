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
          if (item.id === payload.id) {
            return payload;
          }
          else{
            return item
          }
        }),
      };
    default:
      return { ...state };
  }
};

export default todoReducer;
