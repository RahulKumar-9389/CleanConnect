import { Link, useNavigate } from "react-router-dom";
import Logo from "../logo/Logo";
import { useAuth } from "../../context/AuthContext";
import MobileMenu from '../MobileMenu'

const Header = () => {

    const navigate = useNavigate();
    const [auth, setAuth] = useAuth();

    const handleLogout = () => {
        const isConfirm = window.confirm("Are you sure you want to logout!");
        if (isConfirm === true) {
            setAuth({
                user: null,
                token: ""
            });
            localStorage.clear();
            navigate('/login');
        } else {
            return;
        }
    }


    return <header id="header">

        <div className="logo">
            <Logo />
        </div>

        <div className="menu">
            <Link to="/">HOME</Link>
            {
                auth?.user && (
                    auth.user.role === "citizen" ? (
                        <Link to="/citizen/my-reports">MY REPORTS</Link>
                    ) : auth.user.role === "worker" ? (
                        <Link to="/worker/my-work">MY WORK</Link>
                    ) : auth.user.role === "admin" ? (
                        <Link to="/admin/reports">REPORTS</Link>
                    ) : null
                )
            }

        </div>

        <div>
            {
                auth?.user ?
                    <button onClick={handleLogout}>LOGOUT</button>
                    :
                    <button onClick={(e) => navigate('/login')}>LOGIN</button>
            }
        </div>


    </header>
};

export default Header;