import { legacy_createStore } from "redux";
import todoReducer from "./todoReducer";


export const rootReducer=legacy_createStore({
    tasks:todoReducer
})