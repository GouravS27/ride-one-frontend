import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  pickup: null,
  destination: null,
  distance: null,
  duration: null,
  fare: null,
  vehicleType: null,
  currentRide: null,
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
      state.fare = null;
      state.vehicleType = null;
      state.currentRide = null;
    },
    setPickup: (state, action) => {
      state.pickup = action.payload;
    },
    setFare: (state, action) => {
      state.fare = action.payload;
    },
    setVehicleType: (state, action) => {
      state.vehicleType = action.payload;
    },
    setCurrentRide: (state, action) => {
      state.currentRide = action.payload;
    },
    updateRide: (state, action) => {
      if (state.currentRide?._id === action.payload._id) {
        Object.assign(state.currentRide, action.payload);
      }
    },
  },
});

export const {
  setTrip,
  setPickup,
  setFare,
  setVehicleType,
  setCurrentRide,
  updateRide,
} = rideSlice.actions;
export default rideSlice.reducer;