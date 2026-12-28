import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { io } from "socket.io-client";

import { setIncomingRide } from "../redux/slices/captainSlice";

const CaptainSocket = () => {
  const dispatch = useDispatch();
  const socketRef = useRef(null);
  const token = useSelector((state) => state.auth.accessToken);
  const role = useSelector((state) => state.auth.role);
  const { online, location } = useSelector((state) => state.captain);

  const enabled = Boolean(token) && role === "captain" && online;

  // 1. connect and listen
  useEffect(() => {
    if (!enabled) return;

    const socket = io(import.meta.env.VITE_SOCKET_URL, { auth: { token } });
    socketRef.current = socket;

    socket.on("new-ride", (ride) => dispatch(setIncomingRide(ride)));
    socket.on("connect_error", (err) => console.error("Socket:", err.message));

    return () => socket.disconnect(); // server marks captain offline
  }, [enabled, token, dispatch]);

  // 2. send location now and every 10 seconds
  useEffect(() => {
    if (!enabled || !location) return;

    const send = () =>
      socketRef.current?.emit("update-location", {
        lat: location.lat,
        lng: location.lng,
      });

    send();
    const interval = setInterval(send, 10000);

    return () => clearInterval(interval);
  }, [enabled, token, location]);

  return null;
};

export default CaptainSocket;