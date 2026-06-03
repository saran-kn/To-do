import { ACTION } from "./ActionType"

export const setTaskCreator=(data)=>{
        return{
            type:ACTION.SET_TASK,
            payload:data
        }
}

export const editTaskCreator=(data)=>{
    return {
        type:ACTION.EDIT_TASK,
        payload:data
    }
}

export const completedTaskCreator=(data)=>{
    return {
        type:ACTION.COMPLETED_TASK,
        payload:data
    }
}

export const deleteTaskCreator=(data)=>{
    return {
        type:ACTION.DELETE_TASK,
        payload:data
    }
}
export const deleteDoneTaskCreator=(data)=>{
    return {
        type:ACTION.DELETE_DONE\,
        payload:data
    }
}
export const deleteAllTaskCreator=(data)=>{
    return {
        type:ACTION.DELETE_TASK,
        payload:data
    }
}