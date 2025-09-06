import { useEffect, useState } from "react";
import api from '../../config/axiosConfig';
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { IoCloseCircleSharp } from "react-icons/io5";


const Modal = ({ setShowModal, reportID }) => {

    const [workers, setWorkers] = useState([]);
    const [workerID, setWorkerID] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();


    const getWorkers = async () => {
        try {
            const { data } = await api.get('/api/v1/auth/workers');
            if (data && data.success) {
                setWorkers(data.data);
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    useEffect(() => {
        getWorkers();
    }, [])


    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            const { data } = await api.put(`/api/v1/report/assign/${reportID}`, { reportID, workerID });
            if (data && data.success) {
                toast.success(data.message)
                setShowModal(false);
                navigate("/dashboard/admin/reports")
                setLoading(false);
            }
        } catch (error) {
            toast.error(error.message)
        }
        finally {
            setLoading(false);
        }
    }
    return <>
        <div className="workers_container">

            <div className="modal">
                <IoCloseCircleSharp onClick={() => setShowModal(false)} className="close_icon" />
                <form method="post" onSubmit={handleSubmit}>
                    {
                        workers.map((user, index) => {
                            return <div key={user._id} className="modal_input_box">
                                <label htmlFor="index">{user.username}</label>
                                <input id={index} type="radio" value={user._id} onChange={() => setWorkerID(user._id)} />
                            </div>
                        })
                    }

                    <button>{loading ? "PLEASE WAIT..." : "SUBMIT"}</button>
                </form>
            </div>

        </div>
    </>
};

export default Modal;