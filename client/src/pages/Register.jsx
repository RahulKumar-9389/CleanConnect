import { useState } from 'react';
import Layout from '../components/layout/Layout'
import Logo from '../components/logo/Logo';
import { BiLogInCircle } from "react-icons/bi";
import api from '../config/axiosConfig';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const Register = () => {

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await api.post("/api/v1/auth/register", {
                username,
                email,
                password,
                role
            });
            if (data && data.success) {
                toast.success(data.message);
                navigate("/login");
            } else {
                toast.error(data.message);
            }

        } catch (error) {
            console.log(error.message)
        }
    }
    return <>
        <Layout title="Register">
            <section className="form_wrapper">

                <div className="form_container">

                    <div className="left">
                        <Logo />
                        <p>CleanConnect is a citizen-powered platform for reporting waste management issues in your community. Easily submit reports about garbage, littering, or illegal dumping to help keep your city clean and connected.
                        </p>
                        <button onClick={() => navigate("/login")}>LOGIN</button>
                    </div>

                    <div className="right">
                        <h1>Create an Account</h1>
                        <p>Fill in the details below to create an account!</p>

                        <form method="post" onSubmit={handleSubmit}>
                            <input
                                type="text"
                                placeholder='Username'
                                required
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            /> <br />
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
                            /> <br />
                            <select name="role" id="role" value={role} onChange={(e) => setRole(e.target.value)}>
                                <option value="" hidden>Select Role</option>
                                <option value="citizen">Citizen</option>
                                <option value="worker">Worker</option>
                            </select>
                            <button>Register <BiLogInCircle className='login_icon' /></button>
                        </form>
                    </div>

                </div>

            </section>
        </Layout>
    </>
};

export default Register;