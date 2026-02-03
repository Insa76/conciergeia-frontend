// src/components/layout/PrivateRoute.jsx
import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LoadingSpinner from "../components/ui/LoadingSpinner";

const ProtectedRoute = ({ children }) => {
  const { user, isLoading } = useAuth();

  // Mientras carga, muestra spinner
  if (isLoading) {
    return <LoadingSpinner fullPage />;
  }

  // Si no hay usuario, redirige al login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Si tiene usuario, permite el acceso
  return children ? children : <Outlet />;
};

export default ProtectedRoute;
