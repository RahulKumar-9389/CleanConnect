import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../config/axiosConfig';
import { MdKeyboardBackspace } from "react-icons/md";
import toast from 'react-hot-toast';

const MarkCompleted = () => {
    const { reportID } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [image, setImage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!image) {
            toast.error("Please select an image to upload.");
            return;
        }

        try {
            setLoading(true);

            const formData = new FormData();
            formData.append('image', image);

            const { data } = await api.post(
                `/api/v1/report/mark/${reportID}/completed`,
                formData
            );

            if (data && data.success) {
                toast.success(data.message);
                navigate("/worker/my-work")
            }
        } catch (error) {
            console.error('Upload failed:', error);
            toast.error(error?.response?.data?.message || "Failed to update report.");
        } finally {
            setLoading(false);
        }
    };


    return (
        <section className="create_report_container">
            <div className="back_button" onClick={() => navigate(-1)}>
                <MdKeyboardBackspace className="back_icon" />
            </div>

            <form onSubmit={handleSubmit} encType="multipart/form-data">
                <h2>Update The Report</h2>
                <p>To mark the report as completed, upload an image showing the completed work.</p>

                <div className="input_box">
                    <label htmlFor="image">Upload Completed Work Image</label>
                    <input
                        type="file"
                        id="image"
                        onChange={(e) => setImage(e.target.files[0])}
                        accept="image/*"
                        required
                        disabled={loading}
                    />
                </div>

                {image && (
                    <div className="image_preview">
                        <img
                            src={URL.createObjectURL(image)}
                            alt="Preview"
                            style={{ width: '200px', marginTop: '1rem', borderRadius: '8px' }}
                        />
                    </div>
                )}

                <button className="submit_btn" type="submit" disabled={loading}>
                    {loading ? 'Updating...' : 'Update Report'}
                </button>
            </form>
        </section>
    );
};

export default MarkCompleted;
