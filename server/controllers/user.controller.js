import User from '../models/user.model.js';



// REGISTER CONTROLLER
export const registerController = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;
        if (!username || !email || !password) {
            return res.status(404).json({
                success: false,
                message: "Please fill the all required field!"
            })
        }

        const isUserExist = await User.findOne({ email });
        if (isUserExist) {
            return res.status(409).json({
                success: false,
                message: "Email is already registered!"
            })
        }

        // Create new user
        const user = await User.create({
            username,
            email,
            password,
            role
        });

        const createdUser = await User.findById(user._id).select("-password")

        if (!createdUser) {
            return res.status(500).json({
                success: false,
                message: "Something went wrong: User not registered successfully!"
            })
        }

        return res.status(201).json({
            success: true,
            message: "User registered successfully!",
            createdUser
        })
    } catch (error) {
        console.log(error.message)
        res.status(500).json({
            success: false,
            message: "Internal server error!"
        })
    }
};




// LOGIN CONTROLLER
export const loginController = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(404).json({
                success: true,
                message: "Email or Password is not found!"
            })
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials!"
            })
        }

        // compare password
        const isPasswordCorrect = await user.comparePassword(password);
        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials!"
            })
        }

        // generate token
        const token = await user.generateToken();

        return res.status(200).json({
            success: true,
            message: "User logged in successfully!",
            userDetails: {
                username: user.username,
                email: user.email,
                role: user.role
            },
            token
        })

    } catch (error) {
        console.log(error.message)
        res.status(500).json({
            success: false,
            message: "Internal server error!"
        })
    }
};



// GET ALL WORKER
export const getAllWorkers = async (req, res) => {
    try {
        const workers = await User.find({ role: "worker" });

        if (!workers || workers.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No workers found!"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Workers fetched successfully!",
            data: workers
        });
    } catch (error) {
        console.error("Error fetching workers:", error.message);
        return res.status(500).json({
            success: false,
            message: "Internal server error!"
        });
    }
};




