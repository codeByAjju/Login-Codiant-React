import { PublicLayout, PrivateLayout } from "../../layouts";
import publicRoutes from "./public.route";
import privateRoutes from "./private.route";
import routesMap from "../../routeControl/userRoutMap";
import Home  from "../../pages/User/Home/index.page";
import { SuperAdminPrivateLayout, SuperAdminPublicLayout } from "../../layouts";

export const superAdminRoutes = () => {
  return [
    {
      element: <SuperAdminPublicLayout />,
      children: [...publicRoutes()],
    },
    {
      element: <SuperAdminPrivateLayout />,
      children: [...privateRoutes()],
    },
  ];
};