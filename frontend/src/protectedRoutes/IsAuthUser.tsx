import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

export function IsAuthUser() {
  const { authUser } = useSelector((store: any) => store.authReducer);

  if (!authUser) {
    // Not authenticated, redirect to login
    return <Navigate to="/login" replace />;
  }

  if (authUser?.userType === "user") return <Outlet />;
  else {
    <Navigate to="/login" />;
  }
}

export function IsDoctorAuth() {
  const { authUser } = useSelector((store: any) => store.authReducer);

  if (!authUser) {
    // Not authenticated, redirect to login
    return <Navigate to="/login" replace />;
  }

  if (authUser?.userType === "doctor") return <Outlet />;
  else {
    <Navigate to="/login" />;
  }
}
