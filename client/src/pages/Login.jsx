import { useState } from 'react';
import Layout from '../components/layout/Layout'
import Logo from '../components/logo/Logo';
import { BiLogInCircle } from "react-icons/bi";
import api from '../config/axiosConfig';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const [auth, setAuth] = useAuth();


    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const { data } = await api.post("/api/v1/auth/login", { email, password });

            if (data?.success) {
                toast.success(data.message);

                localStorage.setItem("auth", JSON.stringify({
                    user: data.userDetails,
                    token: data.token
                }));

                setAuth({
                    user: data.userDetails,
                    token: data.token
                });

                navigate('/');
            } else {
                toast.error(data.message || "Login failed");
            }

        } catch (error) {
            console.error("Login error:", error);
            toast.error("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };



    return <>
        <Layout title="Login">
            <section className="form_wrapper">

                <div className="form_container">

                    <div className="left">
                        <Logo />
                        <p>CleanConnect is a citizen-powered platform for reporting waste management issues in your community. Easily submit reports about garbage, littering, or illegal dumping to help keep your city clean and connected.
                        </p>
                        <button onClick={() => navigate("/register")}>REGISTER</button>
                    </div>

                    <div className="right">
                        <h1>Welcome Back!</h1>
                        <p>Enter your credentials to access your account.</p>
                        <form method="post" onSubmit={handleSubmit}>

                            <input
                                type="email"
                                placeholder='Email'
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            /> <br />
                            <input
                                type="password"
                                placeholder='Password'
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />

                            <button>Login <BiLogInCircle className='login_icon' /></button>
                        </form>
                    </div>

                </div>

            </section>
        </Layout>
    </>
};

export default Login;