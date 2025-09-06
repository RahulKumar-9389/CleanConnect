import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const MobileMenu = () => {

    const [auth, setAuth] = useAuth();

    return <>
        <div className="mobile_menu_container">

            <div className="mobile_menu">
                <Link to="/">Home</Link>
                {
                    auth?.user && (
                        auth.user.role === "citizen" ? (
                            <Link to="/citizen/my-reports">My Reports</Link>
                        ) : auth.user.role === "worker" ? (
                            <Link to="/worker/my-work">My Work</Link>
                        ) : auth.user.role === "admin" ? (
                            <Link to="/admin/reports">Reports</Link>
                        ) : null
                    )
                }

            </div>

        </div>
    </>
};

export default MobileMenu;