import { Outlet, useNavigate } from "react-router-dom";
import { moduleRoutesList } from "../../route";
import AppLayout from "../App/index.layout";
import { GlobalHeader } from "../../pages";
import { useEffect, useState } from "react";

function SuperAdminPrivateLayout() {
  const navigate = useNavigate();
  const routeList = moduleRoutesList();
  const [redirectpath, setRedirectPath] = useState("");

  useEffect(() => {
    if (redirectpath) {
      navigate(redirectpath);
    }
  }, [redirectpath]);

  return (
    <>
      <AppLayout setRedirectPath={setRedirectPath} >
        <main className="nk-body bg-lighter npc-default has-sidebar">
          <div className="nk-app-root">
            <div className="nk-main">
              Super Admin Private Layout
            </div>
          </div>
        </main>
      </AppLayout>
    </>
  );
}

export default SuperAdminPrivateLayout;
