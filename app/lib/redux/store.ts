import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { Api } from "./services/Api";
import userReducer from "./slices/userSlice";
import formReducer from "./slices/formSlice";
import controlReducer from './slices/controlSlice'
import { authMiddleware } from "../AuthMiddleware";


export const store = configureStore({
  reducer: {
    [Api.reducerPath]: Api.reducer,
    user: userReducer,
    form: formReducer,
    control: controlReducer,
  
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(Api.middleware).concat(authMiddleware),
});
//export type AppStore = ReturnType<unknown>;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const outSideDispatch = store.dispatch;
export const outSideControllState = store.getState().control;

setupListeners(store.dispatch);
