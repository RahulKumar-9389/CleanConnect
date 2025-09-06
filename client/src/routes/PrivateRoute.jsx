// components/PrivateRoute.jsx
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ allowedRoles }) => {
    const [auth, , loading] = useAuth();

    if (loading) {
        return <h1>Loading...</h1>;
    }

    if (!auth?.user) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles.includes(auth.user.role)) {
        return <Outlet />;
    }

    return <Navigate to="/unauthorized" replace />;
};

export default PrivateRoute;
