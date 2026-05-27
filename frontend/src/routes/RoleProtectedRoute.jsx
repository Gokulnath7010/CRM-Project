import { Navigate } from "react-router-dom";

import { hasPermission } from "../utils/permissions";

function RoleProtectedRoute({
    children,
    allowedRoles,
}) {

    if (!hasPermission(allowedRoles)) {

        return <Navigate to="/dashboard" />;
    }

    return children;
}

export default RoleProtectedRoute;