import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = () => {
  const accessToken = useSelector(
    (state) => state.auth.accessToken,
  );

  if (!accessToken || accessToken.trim() === "") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;