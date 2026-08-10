import React from "react";
import { Outlet, Navigate } from "react-router-dom";
import { GetLocalStorageToken } from "../../utils/common.util";
import routesMap from "../../routeControl/userRoutMap";

function PrivateLayout() {
  const token = GetLocalStorageToken();
  if (!token) {
    return <Navigate to={routesMap.LOGIN.path} replace />;
  }
  return <>
    <Outlet />
  </>;
}

export default PrivateLayout;
