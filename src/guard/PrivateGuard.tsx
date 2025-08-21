import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import { RootState } from "../store";

export const PrivateGuard = () => {
     
    const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
    
    return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}