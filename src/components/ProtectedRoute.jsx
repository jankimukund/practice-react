import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ children }) => {
  const isAuth = useSelector((state) => state.auth.isAuthenticated);

  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }

  // Handle both children and Outlet patterns explicitly
  return children ? <>{children}</> : <Outlet />;
};

export default ProtectedRoute;
