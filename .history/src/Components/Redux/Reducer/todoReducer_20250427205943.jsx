import { ACTION } from "../ActionCreator/ActionType"

const initialState={
    allTask=[]
}

const todoReducer=(state={initialState},{type,payload})=>{


    switch(type){
        case ACTION.SET_TASK:
            return {...state,allTask:[...state.allTask,payload]}
        default:
            return {...state}
    }
}

export default todoReducer