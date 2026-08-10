import { PublicLayout, PrivateLayout } from "../../layouts";
import publicRoutes from "./public.route";
import privateRoutes from "./private.route";
import routesMap from "../../routeControl/userRoutMap";
import Home  from "../../pages/User/Home/index.page";

export const userRoutes = () => {
  return [
    {
      element: <PublicLayout />,
      children: [...publicRoutes()]
    },
    {
      element: <PrivateLayout />,
      children: [...privateRoutes()]
    }
  ];
};
