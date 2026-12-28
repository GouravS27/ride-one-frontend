import { createSlice } from "@reduxjs/toolkit";

const captainSlice = createSlice({
  name: "captain",
  initialState: {
    online: true,
    location: null, // { address, lat, lng }
    incomingRide: null,
    activeRide: null,
  },
  reducers: {
    setOnline: (state, action) => {
      state.online = action.payload;
    },
    setCaptainLocation: (state, action) => {
      state.location = action.payload;
    },
    setIncomingRide: (state, action) => {
      state.incomingRide = action.payload;
    },
    setActiveRide: (state, action) => {
      state.activeRide = action.payload;
      state.incomingRide = null;
    },
  },
});

export const { setOnline, setCaptainLocation, setIncomingRide, setActiveRide } =
  captainSlice.actions;
export default captainSlice.reducer;