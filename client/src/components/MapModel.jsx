import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import './MapModal.css'

// Fix default icon issue in leaflet (optional but recommended)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
    iconUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
    shadowUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const MapModal = ({ show, onClose, latitude, longitude }) => {
    if (!show || latitude == null || longitude == null) return null;

    return (
        <>
            {/* Modal backdrop */}
            <div
                className="modal-backdrop"
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100vw",
                    height: "100vh",
                    backgroundColor: "rgba(0,0,0,0.5)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    zIndex: 9999,
                }}
                onClick={onClose} // Clicking outside closes modal
            >
                {/* Modal content */}
                <div
                    className="modal-content"
                    style={{
                        position: "relative",
                        width: "90vw",
                        maxWidth: "600px",
                        height: "400px",
                        backgroundColor: "white",
                        borderRadius: "8px",
                        overflow: "hidden",
                    }}
                    onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
                >
                    {/* Close button */}
                    <button
                        onClick={onClose}
                        style={{
                            position: "absolute",
                            top: "10px",
                            right: "10px",
                            background: "transparent",
                            border: "none",
                            fontSize: "24px",
                            cursor: "pointer",
                            zIndex: 10000,
                        }}
                        aria-label="Close Map"
                    >
                        &times;
                    </button>

                    {/* Leaflet Map */}
                    <MapContainer
                        center={[latitude, longitude]}
                        zoom={13}
                        style={{ height: "100%", width: "100%" }}
                        scrollWheelZoom={false}
                    >
                        <TileLayer
                            attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        <Marker position={[latitude, longitude]}>
                            <Popup>Report Location</Popup>
                        </Marker>
                    </MapContainer>
                </div>
            </div>
        </>
    );
};

export default MapModal;
