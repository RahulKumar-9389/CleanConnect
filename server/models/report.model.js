import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Report title is required!"],
            trim: true,
        },
        description: {
            type: String,
            required: [true, "Description is required!"],
        },
        status: {
            type: String,
            enum: ["in-progress", "pending", "completed"],
            default: "pending"
        },
        image: {
            type: String,
            required: [true, "Image is required!"],
        },
        location: {
            type: {
                type: String,
                enum: ["Point"],
                required: [true, "Location type is required!"],
            },
            coordinates: {
                type: [Number],
                required: [true, "Coordinates are required!"],
            },
        },
        uploadedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        assignTo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
        },
    },
    {
        timestamps: true,
    }
);


reportSchema.index({ location: "2dsphere" });

export default mongoose.model("Report", reportSchema);
