import mongoose, { Schema } from "mongoose";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"

const userSchema = new Schema(
    {
        username: {
            type: String,
            required: [true, "Username is required!"],
            trim: true
        },
        email: {
            type: String,
            required: [true, "Email is required!"],
            unique: true,
            lowercase: true
        },
        password: {
            type: String,
            required: [true, "Password is required"],
            minLength: [3, "Password must be at least 3 characters long!"]
        },
        role: {
            type: String,
            enum: ["citizen", "worker", "admin"],
            default: "citizen"
        }
    },
    {
        timestamps: true
    }
);


// HASH PASSWORD
userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) {
        next();
    }

    const salt_rounds = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt_rounds);
    next();
})



// COMPARE PASSWORD
userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
}


// GENERATE  TOKEN
userSchema.methods.generateToken = function () {
    return jwt.sign(
        {
            _id: this._id,
            role: this.role
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY

        })
}


export default mongoose.model("User", userSchema)