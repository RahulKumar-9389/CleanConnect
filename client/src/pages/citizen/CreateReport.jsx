import { useState } from 'react';
import api from '../../config/axiosConfig';
import { VscLocation } from "react-icons/vsc";
import { MdKeyboardBackspace } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const CreateReport = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState(null);
    const [coordinates, setCoordinates] = useState([0, 0]);

    const [loading, setLoading] = useState(false);
    const naviate = useNavigate();



    const fetchLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    setCoordinates([longitude, latitude]);
                },
                () => setError('Failed to get location')
            );
        } else {
            setError('Geolocation is not supported');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const formData = new FormData();
            formData.append('title', title);
            formData.append('description', description);
            formData.append('image', image);
            formData.append('location', JSON.stringify({
                coordinates
            }));

            const { data } = await api.post('/api/v1/report/create-report', formData);

            if (data && data.success) {
                toast.success(data.message);
                setTitle('');
                setDescription('');
                setImage(null);
                setCoordinates([0, 0]);
                naviate("/citizen/my-reports");
            }

        } catch (err) {
            console.log(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="create_report_container">

            <div className="back_button" onClick={(() => naviate(-1))}>
                <MdKeyboardBackspace className='back_icon' />
            </div>

            <form onSubmit={handleSubmit} encType="multipart/form-data">
                <h2>Create Report</h2>
                <p>Please fill the details below to create report!</p>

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
                    <label htmlFor="image">Image</label>
                    <input
                        type="file"
                        id="image"
                        onChange={(e) => setImage(e.target.files[0])}
                        accept="image/*"
                        required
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
                    {loading ? 'Submitting...' : 'Create Report'}
                </button>
            </form>
        </section>
    );
};

export default CreateReport;
