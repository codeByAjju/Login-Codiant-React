import SuperAdminAccessRoute from "../../../routeControl/superAdminRoutMap";
import { Home } from "../../../pages";
import { SuperAdminHomePage } from "../../../pages/SuperAdmin";

export default function route() {
  return [
    {
      path: SuperAdminAccessRoute.HOME.path,
      name: "Home",
      key: SuperAdminAccessRoute.HOME.path,
      commonRoute: true,
      private: false,
      withAuth: true,
      belongsToHeader: true,
      element: <SuperAdminHomePage />,
    },
  ];
}
