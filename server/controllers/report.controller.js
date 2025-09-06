import uploadOnCloudinary from "../config/cloudinary.js";
import Report from '../models/report.model.js';
import User from '../models/user.model.js';

// CREATE REPORT CONTROLLER
export const createReportController = async (req, res) => {
    try {
        const { title, description, location: locationRaw } = req.body;
        const image = req.file;

        // Validate required fields
        if (!title || !description || !locationRaw) {
            return res.status(400).json({
                success: false,
                message: "Please fill in all required fields: title, description, and location."
            });
        }

        if (!image) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image for the report."
            });
        }

        // Upload image to Cloudinary
        const reportImage = await uploadOnCloudinary(image.path);

        // Parse and validate location
        let coordinates;
        try {
            const parsedLocation = typeof locationRaw === 'string'
                ? JSON.parse(locationRaw)
                : locationRaw;

            if (
                !parsedLocation.coordinates ||
                !Array.isArray(parsedLocation.coordinates) ||
                parsedLocation.coordinates.length !== 2
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid coordinates. Expected format: { coordinates: [longitude, latitude] }"
                });
            }

            coordinates = parsedLocation.coordinates;
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: "Failed to parse location. Ensure it's in valid JSON format.",
                error: error.message
            });
        }

        const [longitude, latitude] = coordinates;

        // Create new report
        const report = await Report.create({
            title,
            description,
            image: reportImage,
            location: {
                type: 'Point',
                coordinates: [longitude, latitude]
            },
            uploadedBy: req.user._id
        });

        return res.status(201).json({
            success: true,
            message: "Report created successfully!",
            report
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error!",
            error: error.message
        });
    }
};




// GET REPORTS CONTROLLER
export const getReportsController = async (req, res) => {
    try {
        const userID = req.user._id;
        if (!userID) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized access!"
            })
        }

        const reports = await Report.find({ uploadedBy: userID }).sort({ createdAt: -1 })
        if (reports.length < 1) {
            return res.status(404).json({
                success: false,
                message: "There is no report available in database!"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Reports fetched successfully!",
            reports
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error!",
            error: error.message
        });
    }
};



// GET ASSIGN REPORTS
export const getAssignReportsController = async (req, res) => {
    try {
        const userID = req.user._id;
        if (!userID) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized access!"
            })
        }

        const reports = await Report.find({ assignTo: userID }).sort({ createdAt: -1 })
        if (reports.length < 1) {
            return res.status(404).json({
                success: false,
                message: "There is no report available in database!"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Reports fetched successfully!",
            reports
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error!",
            error: error.message
        });
    }
};



// DELETE REPORT CONTROLLER 
export const deleteReportController = async (req, res) => {
    try {
        const { reportID } = req.params;

        const deletedReport = await Report.findByIdAndDelete(reportID);
        if (!deletedReport) {
            return res.status(404).json({
                success: false,
                message: "Report not found!"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Report deleted successfully!"
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error!",
            error: error.message
        });
    }
}



// EDIT REPORT CONTROLLER 
export const editReportController = async (req, res) => {
    try {
        const { title, description, location: locationRaw } = req.body;
        const image = req.file;
        const { reportID } = req.params;
        const userID = req.user._id;

        // Validate required fields
        if (!title || !description || !locationRaw) {
            return res.status(400).json({
                success: false,
                message: "Please fill in all required fields: title, description, and location."
            });
        }

        // Check if report exists
        const report = await Report.findById(reportID);
        if (!report) {
            return res.status(404).json({
                success: false,
                message: "No report found!"
            });
        }

        // Authorization check
        if (report.uploadedBy.toString() !== userID.toString()) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized to edit this report!"
            });
        }

        // Parse and validate location
        let coordinates;
        try {
            const parsedLocation = typeof locationRaw === 'string'
                ? JSON.parse(locationRaw)
                : locationRaw;

            if (
                !parsedLocation.coordinates ||
                !Array.isArray(parsedLocation.coordinates) ||
                parsedLocation.coordinates.length !== 2
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid coordinates. Expected format: { coordinates: [longitude, latitude] }"
                });
            }

            coordinates = parsedLocation.coordinates;
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: "Failed to parse location. Ensure it's in valid JSON format.",
                error: error.message
            });
        }

        // Optional: upload image if provided
        let reportImage = report.image;
        if (image) {
            const uploadResult = await uploadOnCloudinary(image.path);
            if (!uploadResult || !uploadResult.url) {
                return res.status(500).json({
                    success: false,
                    message: "Image upload failed."
                });
            }
            reportImage = uploadResult.url;
        }

        // Update the report
        const updatedReport = await Report.findByIdAndUpdate(
            reportID,
            {
                title,
                description,
                image: reportImage,
                location: {
                    type: 'Point',
                    coordinates: [coordinates[0], coordinates[1]]
                }
            },
            { new: true }
        );

        return res.status(200).json({
            success: true,
            message: "Report updated successfully!",
            updatedReport
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error!",
            error: error.message
        });
    }
};




// GET SINGLE REPORT CONTROLLER
export const getSingleReportController = async (req, res) => {
    try {
        const { reportID } = req.params;

        const report = await Report.findById(reportID)
            .populate("uploadedBy", "name email")

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Report fetched successfully",
            report,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message,
        });
    }
};




// GET ALL REPORTS CONTROLLER
export const getAllReportsController = async (req, res) => {
    try {
        const reports = await Report.find();
        if (reports.length < 1) {
            return res.status(404).json({
                message: "No report found!"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Report fetched successfully!",
            reports
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message,
        });
    }
}




// ASSIGN REPORT TO WORKER 
export const assignReportController = async (req, res) => {
    try {
        const { reportID } = req.params;
        const { workerID } = req.body;

        const worker = await User.findById(workerID);
        if (!worker) {
            return res.status(404).json({
                success: false,
                message: "Invalid user"
            })
        }

        const report = await Report.findByIdAndUpdate(
            reportID,
            {
                assignTo: workerID,
                status: "in-progress"
            },
            { new: true }
        )

        return res.status(200).json({
            success: true,
            message: "Report assigned to worker successfully!",
            report
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message,
        });
    }
}




// GET ASSIGN REPORT 

export const getAssignedReport = async (req, res) => {
    try {
        const workerID = req.user._id;

        if (!workerID) {
            return res.status(404).json({
                success: false,
                message: "Worker not found!"
            })
        }

        const reports = await Report.find({ assignTo: workerID });
        return res.status(200).json({
            success: true,
            message: "Reports fetched successfully!",
            reports
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message,
        });
    }
};


// MARK REPORT AS COMPLETED 
export const markReportCompleted = async (req, res) => {
    try {
        const workerID = req.user._id;
        const { reportID } = req.params;

        console.log(reportID)

        const image = req.file;

        if (!image) {
            return res.status(404).json({
                success: false,
                message: "Please upload the image of completed work!"
            });
        }

        // Upload image to Cloudinary
        const completedImage = await uploadOnCloudinary(image.path);

        const worker = await User.findById(workerID);
        if (!worker) {
            return res.status(404).json({
                success: false,
                message: "User not found!"
            });
        }

        const report = await Report.findById(reportID);
        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found!"
            });
        }

        report.status = "completed";
        report.image = completedImage;
        await report.save();

        return res.status(200).json({
            success: true,
            message: "Report marked as completed!",
            report
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message,
        });
    }
};
