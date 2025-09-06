import { useNavigate } from "react-router-dom";
import Layout from "../../components/layout/Layout";
import api from '../../config/axiosConfig'
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaRegEdit } from "react-icons/fa";
import { IoAdd, IoTrashOutline } from "react-icons/io5";

const MyReports = () => {
    const navigate = useNavigate();
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(false);


    const getReports = async () => {
        try {
            setLoading(true);
            const { data } = await api.get("/api/v1/report/get-reports");
            if (data && data.success) {
                setReports(data?.reports);
                setLoading(false);
            }
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getReports();
    }, [])



    const handleDeleteReport = async (reportID) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this report?");
        if (!confirmDelete) return;

        try {
            const { data } = await api.delete(`/api/v1/report/delete-report/${reportID}`);
            if (data && data.success) {
                toast.success(data.message);
                setReports((prev) => prev.filter((r) => r._id !== reportID));
            }
        } catch (error) {
            console.log(error.message);
            toast.error("Failed to delete report.");
        }
    };

    if (loading) {
        return <>
            <Layout title="My-Reports">
                <div className="loading_container">
                    <div className="loader"></div>
                    <p>Loading...</p>
                </div>
            </Layout>
        </>
    }



    return <>
        <Layout title="My-Reports">

            {
                reports.length === 0 ?
                    <>
                        <div className="empty">
                            <h1>Opps! you have not posted any report till now</h1>
                            <button
                                className="add_new_btn"
                                onClick={() => navigate('/citizen/create-report')}
                            >POST NOW</button>
                        </div>
                    </>
                    :
                    <section className="my_reports_container">
                        <button
                            className="add_new_btn"
                            onClick={() => navigate('/citizen/create-report')}
                        >NEW <IoAdd className="add_icon" /></button>
                        <table>
                            <thead>
                                <tr>
                                    <th>SR No.</th>
                                    <th>Title</th>
                                    <th>Status</th>
                                    <th>Uploaded At</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    reports?.map((item, index) => {
                                        return <tr key={item._id}>
                                            <td data-label="Sr No.">{index + 1}</td>
                                            <td data-label="Title">{item.title}</td>
                                            <td data-label="Status">
                                                <button
                                                    className={
                                                        item.status === "pending"
                                                            ? "status pending"
                                                            : item.status === "in-progress"
                                                                ? "status inprogress"
                                                                : item.status === "completed"
                                                                    ? "status completed"
                                                                    : "status"
                                                    }
                                                >
                                                    {item.status}
                                                </button>

                                            </td>
                                            <td data-label="Uploaded At">
                                                {new Date(item.createdAt).toLocaleString("en-US", {
                                                    year: "numeric",
                                                    month: "short",
                                                    day: "numeric",
                                                })}
                                            </td>

                                            <td data-label="Actions">
                                                <div className="actions_buttons">
                                                    <FaRegEdit onClick={() => navigate(`/citizen/edit-report/${item._id}`)} className="action_icon" />
                                                    <IoTrashOutline onClick={() => handleDeleteReport(item._id)} className="action_icon" />
                                                </div>
                                            </td>

                                        </tr>
                                    })
                                }
                            </tbody>
                        </table>
                    </section>
            }

        </Layout>
    </>
};

export default MyReports;