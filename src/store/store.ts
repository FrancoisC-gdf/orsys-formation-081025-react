import { combineReducers, configureStore } from "@reduxjs/toolkit";
import currentReducer from "./current";
import ressourcesReducer from "./ressources";
import { loadRessources } from "./asyncCaller";

const store = configureStore({
  reducer: combineReducers({
    current: currentReducer,
    ressources: ressourcesReducer,
  }),
});

store.dispatch(loadRessources());

export default store;
export type RootState = ReturnType<typeof store.getState>;

