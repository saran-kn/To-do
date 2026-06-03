import { legacy_createStore } from "redux";
import { rootReducer } from "../Reducer/rootReducer";


export const store=legacy_createStore(rootReducer)