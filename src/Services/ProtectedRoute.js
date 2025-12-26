
import { Navigate } from "react-router-dom";

function ProtectedRoute({children, allowedRoles}){
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    // USER NOT LOGGED IN → redirect to DefaultErp
    if(!token){
        return <Navigate to="/Default" />
    }

    if(!allowedRoles.includes(role)){
        return <h1 className="text-danger text-center mt-5">❌ Unauthorized - You do not have access to this page.</h1>
    }
    return children;
}

export default ProtectedRoute;