import mongoose from "mongoose";


export const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGO_URI}/cleanconnect`)
        console.log("MongoDB connected successfully!");
    } catch (error) {
        console.log("MongoDB connection FAILED ", error.message);
        process.exit(1)
    }
}
