import { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { GetLocalStorageToken } from '../../utils/common.util';
import routesMap from '../../routeControl/userRoutMap';

function PublicLayout() {
    const navigate = useNavigate();

    useEffect(() => {
        if (GetLocalStorageToken()) {
            navigate(routesMap.DASHBOARD.path, { replace: true });
        }
    }, [navigate]);

    return <>
    <Outlet/>
    </>;
}

export default PublicLayout; 