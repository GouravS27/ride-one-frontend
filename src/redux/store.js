import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import rideReducer from "./slices/rideSlice";
import captainReducer from "./slices/captainSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    ride: rideReducer,
    captain: captainReducer,
  },
});

export default store;