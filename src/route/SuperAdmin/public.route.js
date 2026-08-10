import homeRoutes from "./Home/index.route.jsx";
import auth from "./Auth/index.route.jsx";
export default function route() {
    return [
        ...homeRoutes(),
        ...auth(),
    ]
}