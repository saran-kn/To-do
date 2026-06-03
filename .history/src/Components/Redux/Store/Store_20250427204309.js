import { legacy_createStore } from "redux";
import todoReducer from "../Reducer/todoReducer";


export const store=legacy_createStore({
    tasks:todoReducer
})