import SuperAdminAccessRoute from "../../../routeControl/superAdminRoutMap";
import { Home } from "../../../pages";
import { SuperAdminHomePage } from "../../../pages/SuperAdmin";

export default function route() {
  return [
    {
      path: SuperAdminAccessRoute.DASHBOARD.path,
      name: "Dashboard",
      key: SuperAdminAccessRoute.DASHBOARD.path,
      commonRoute: true,
      private: false,
      withAuth: true,
      belongsToHeader: true,
      element: <SuperAdminHomePage />,
    },
  ];
}
