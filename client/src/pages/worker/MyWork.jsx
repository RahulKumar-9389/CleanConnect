import { useEffect, useState } from "react";
import Layout from "../../components/layout/Layout";
import toast from "react-hot-toast";
import api from '../../config/axiosConfig';
import { BsArrowRight } from "react-icons/bs";
import { Link } from "react-router-dom";
import MapModal from "../../components/MapModel";

const MyWork = () => {
    const [reports, setReports] = useState([]);
    const [selectedLocation, setSelectedLocation] = useState(null);
    const [loading, setLoading] = useState(false);

    const getReports = async () => {
        try {
            setLoading(true);
            const { data } = await api.get("/api/v1/report/my-work");
            if (data && data.success) {
                setReports(data.reports);
            }
        } catch (error) {
            toast.error(error.message || "Failed to fetch reports");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getReports();
    }, []);

    if (loading) {
        return (
            <Layout title="My-Work">
                <div className="loading_container">
                    <div className="loader"></div>
                    <p>Loading...</p>
                </div>
            </Layout>
        );
    }

    return (
        <Layout title="My-Work">
            {reports.length === 0 ? (
                <div className="empty">
                    <h1>Oops! There is no work for you.</h1>
                </div>
            ) : (
                <section className="my_reports_container">
                    <table>
                        <thead>
                            <tr>
                                <th>SR No.</th>
                                <th>Title</th>
                                <th>Status</th>
                                <th>Uploaded At</th>
                                <th>Location</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reports.map((item, index) => (
                                <tr key={item._id}>
                                    <td data-label="SR No.">{index + 1}</td>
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
                                    <td data-label="Location">
                                        <button
                                            className="location_btn"
                                            onClick={() => {
                                                if (
                                                    item.location &&
                                                    Array.isArray(item.location.coordinates) &&
                                                    item.location.coordinates.length === 2
                                                ) {
                                                    setSelectedLocation({
                                                        latitude: item.location.coordinates[1],
                                                        longitude: item.location.coordinates[0],
                                                    });
                                                } else {
                                                    toast.error("Location not available for this report");
                                                }
                                            }}
                                        >
                                            View on Map
                                        </button>
                                    </td>
                                    <td data-label="Actions">
                                        {item.status === "completed" ? (
                                            "Completed"
                                        ) : (
                                            <>
                                                <Link to={`/worker/mark/${item._id}`}>Mark As Completed</Link>
                                                <BsArrowRight
                                                    size={"20px"}
                                                    style={{ verticalAlign: "middle", marginLeft: "5px" }}
                                                />
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>

                    {/* MapModal to show location */}
                    <MapModal
                        show={selectedLocation !== null}
                        onClose={() => setSelectedLocation(null)} // <-- Close handler
                        latitude={selectedLocation?.latitude}
                        longitude={selectedLocation?.longitude}
                    />
                </section>
            )}
        </Layout>
    );
};

export default MyWork;
