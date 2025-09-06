import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../config/axiosConfig';
import { VscLocation } from "react-icons/vsc";
import { MdKeyboardBackspace } from "react-icons/md";
import toast from 'react-hot-toast';

const EditReport = () => {
    const { reportID } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState(null);
    const [coordinates, setCoordinates] = useState([0, 0]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchReport = async () => {
            try {
                const res = await api.get(`/api/v1/report/get-report/${reportID}`);
                const report = res.data.report;

                setTitle(report.title);
                setDescription(report.description);
                setCoordinates(report.location.coordinates);
            } catch (error) {
                toast.error("Failed to load report data.");
                console.error(error);
            }
        };

        fetchReport();
    }, [reportID]);

    // Get user location
    const fetchLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    setCoordinates([longitude, latitude]);
                },
                () => toast.error("Failed to get location")
            );
        } else {
            toast.error("Geolocation not supported");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const formData = new FormData();
            formData.append('title', title);
            formData.append('description', description);
            if (image) formData.append('image', image);
            formData.append('location', JSON.stringify({ coordinates }));

            const { data } = await api.put(`/api/v1/report/edit-report/${reportID}`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });

            if (data.success) {
                toast.success(data.message);
                navigate('/citizen/my-reports');
            }

        } catch (err) {
            toast.error("Update failed.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="create_report_container">
            <div className="back_button" onClick={() => navigate(-1)}>
                <MdKeyboardBackspace className='back_icon' />
            </div>

            <form onSubmit={handleSubmit} encType="multipart/form-data">
                <h2>Edit Report</h2>
                <p>Edit your report details below.</p>

                <div className="input_box">
                    <label htmlFor="title">Title</label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>

                <div className="input_box">
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    />
                </div>

                <div className="input_box">
                    <label htmlFor="image">Replace Image (optional)</label>
                    <input
                        type="file"
                        id="image"
                        onChange={(e) => setImage(e.target.files[0])}
                        accept="image/*"
                    />
                </div>

                <div className="input_box">
                    <label>Location</label>
                    <button type="button" onClick={fetchLocation}>
                        Use My Location <VscLocation className='location_icon' />
                    </button>
                    {coordinates[0] !== 0 && (
                        <p>
                            Location set to: Lat {coordinates[1]}, Lon {coordinates[0]}
                        </p>
                    )}
                </div>

                <button className='submit_btn' type="submit" disabled={loading}>
                    {loading ? 'Updating...' : 'Update Report'}
                </button>
            </form>
        </section>
    );
};

export default EditReport;
