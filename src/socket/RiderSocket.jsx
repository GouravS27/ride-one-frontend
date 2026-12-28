import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { io } from "socket.io-client";

import { updateRide } from "../redux/slices/rideSlice";

const RiderSocket = () => {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.accessToken);
  const role = useSelector((state) => state.auth.role);

  useEffect(() => {
    if (!token || role !== "user") return;

    const socket = io(import.meta.env.VITE_SOCKET_URL, { auth: { token } });
    const handleRide = (ride) => dispatch(updateRide(ride));

    socket.on("ride-confirmed", handleRide);
    socket.on("ride-started", handleRide);
    socket.on("ride-ended", handleRide);
    socket.on("connect_error", (err) => console.error("Socket:", err.message));

    return () => socket.disconnect();
  }, [token, role, dispatch]);

  return null;
};

export default RiderSocket;