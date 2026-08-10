import PropTypes from "prop-types";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { generatePath, matchPath, useLocation, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { baseRoutes } from "../../helpers/baseRoutes";
import { getUserAuthData } from "../../redux/AuthSlice/index";
import { getCompletePathList } from "../../route";
import authDriver from "../../utils/auth.util";
import logger from "../../utils/logger";
import userAccessRoute from "../../routeControl/userRoutMap";
import SuperAdminAccessRoute from "../../routeControl/superAdminRoutMap";

/**
 * Functional component representing the main application layout.
 * Manages user authentication, redirects, and renders children components.
 * @param {Object} setRedirectPath - Function to set the redirection path.
 * @param {ReactNode} children - The components to be rendered within the layout.
 */
function AppLayout({ setRedirectPath, children }) {
  const location = useLocation(); 
  const params = useParams();
  const userData = useSelector(getUserAuthData);
  /**
   * Function to generate a path based on the provided data and parameters.
   * @param {string} data - The path template.
   * @returns {string} - The generated path.
   */

  function getGeneratedPath(data) {
    try {
      return generatePath(data, params);
    } catch (error) {
      logger(error);
      return data;
    }
  }

  // Find the active route based on the current browser path
  const activeRoute = getCompletePathList().find((e) => {
    const routePath = getGeneratedPath(e.key);
    const browserPath = location.pathname;
    return routePath === browserPath;
  });
//   const activeRoute = getCompletePathList().find((e) =>
//   matchPath({ path: e.key, end: true }, location.pathname)
// );
  const roleRedirectMap = {
    Admin: SuperAdminAccessRoute.DASHBOARD.path,
    User: userAccessRoute.DASHBOARD.path,
  };
  // const activeRoute = getCompletePathList().find(e => e.key === location.pathname);
  // const activeRoute = getCompletePathList().find(e => e.key.search(location.pathname.replace(/[0-9]/g, '')) >=0)
  const isPrivate = activeRoute?.private;
  const isValid = authDriver(activeRoute, userData, location.pathname);
  /**
   * Function to check the validity of the user and redirect accordingly.
   */
  function checkValid() {
    if (!isValid) {
      let publicPath = "/login";
      let privatePath = "";
      let path = "";

      let checkData =
        Array.isArray(userData?.UserRoles) && userData.UserRoles.length > 0
          ? userData.UserRoles[0].Role?.name
          : path;

      if (
        ["Admin", "User"].includes(
          checkData
        )
      ) {
        privatePath = `${roleRedirectMap[checkData]}`;
        publicPath = `${baseRoutes.userBaseRoutes}/login`;
      } else {
        privatePath = "/login";
      }

      if (isPrivate === true) {
        /** ******* If route type is private but not*****************
         * ******* able to prove their identity as valid entity*****
         * ********* so redirect it to public route******** */
        toast.warning("Your Token is expired. Please login again.");
        setRedirectPath(publicPath);
        // return false;
      } else if (isPrivate === false) {
        /** ******* If route type is public but not*****************
         * ******* able to prove their identity as valid entity*****
         * ********* so redirect it to private route******** */
        setRedirectPath(privatePath);
      }
    } else {
      // setRedirectPath(location.pathname);
    }
  }

  useEffect(() => {
    checkValid();
  }, [location.pathname]);

  // Render children components only if the user is valid
  return <>{isValid && children}</>;
}

export default AppLayout;
AppLayout.propTypes = {
  setRedirectPath: PropTypes.func.isRequired,
  children: PropTypes.node,
};
