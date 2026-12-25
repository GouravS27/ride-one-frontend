import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  pickup: null,
  destination: null,
  distance: null,
  duration: null,
};

const rideSlice = createSlice({
  name: "ride",
  initialState,
  reducers: {
    setTrip: (state, action) => {
      const { origin, destination, distance, duration } = action.payload;
      state.pickup = origin;
      state.destination = destination;
      state.distance = distance;
      state.duration = duration;
    },
  },
});

export const { setTrip } = rideSlice.actions;
export default rideSlice.reducer;