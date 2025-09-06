import { useEffect, useState } from 'react';
import api from '../../config/axiosConfig';
import toast from 'react-hot-toast';
import Modal from '../../components/admin/Modal';
import Layout from '../../components/layout/Layout';

const Reports = () => {

    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(false);

    const [showModal, setShowModal] = useState(false);
    const [reportID, setReportID] = useState("");

    const getReports = async () => {
        try {
            setLoading(true);
            const { data } = await api.get("/api/v1/report/get-all-reports");
            if (data && data.success) {
                setReports(data.reports);
                setLoading(false);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message)
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getReports();
    }, [])


    const handleOnClick = (ID) => {
        setShowModal(true);
        setReportID(ID)
    }

    if (loading) {
        return <>
            <Layout title="Reports">
                <div className="loading_container">
                    <div className="loader"></div>
                    <p>Loading...</p>
                </div>
            </Layout>
        </>
    }

    return <>
        <Layout title="Reports">
            {
                reports.length === 0 ? <>
                    <h1>No Reports Available</h1>
                </> :
                    <>
                        <section className="reports_container">

                            {
                                showModal && <Modal setShowModal={setShowModal} reportID={reportID} />
                            }

                            <table>

                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Title</th>
                                        <th>Status</th>
                                        <th>Created At</th>
                                        <th>Image of completed task</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {
                                        reports?.map((item, index) => {
                                            return <tr key={item._id}>
                                                <td data-label="ID">{index + 1}</td>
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

                                                <td data-label="Image">
                                                    {
                                                        item.status === "completed" ?
                                                            <img src={item.image} alt={item.title} />
                                                            :
                                                            <>Not yet completed</>
                                                    }
                                                </td>

                                                <td style={{ cursor: "pointer" }} onClick={() => handleOnClick(item._id)}>
                                                    {

                                                        <button className="cssbuttons-io-button">
                                                            {item.assignTo === null ? "Assign" : "Reassign"}
                                                            <div className="icon">
                                                                <svg
                                                                    height="24"
                                                                    width="24"
                                                                    viewBox="0 0 24 24"
                                                                    xmlns="http://www.w3.org/2000/svg"
                                                                >
                                                                    <path d="M0 0h24v24H0z" fill="none"></path>
                                                                    <path
                                                                        d="M16.172 11l-5.364-5.364 1.414-1.414L20 12l-7.778 7.778-1.414-1.414L16.172 13H4v-2z"
                                                                        fill="currentColor"
                                                                    ></path>
                                                                </svg>
                                                            </div>
                                                        </button>

                                                    }
                                                </td>

                                            </tr>
                                        })
                                    }
                                </tbody>

                            </table>z
                        </section>
                    </>
            }
        </Layout>
    </>
};

export default Reports;