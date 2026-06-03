import { combineReducers, legacy_createStore } from "redux";
import todoReducer from "./todoReducer";


export const rootReducer=combineReducers({
    tasks:todoReducer
})