import { configureStore } from "@reduxjs/toolkit";
import notificationReducer from "../features/notification/notificationSlice";

export const store = configureStore({
  reducer: {
    notification: notificationReducer,
  },
  devTools: import.meta.env.MODE !== "production",
});

//  Types (VERY IMPORTANT for TS projects)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;