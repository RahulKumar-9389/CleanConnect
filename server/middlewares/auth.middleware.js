import User from '../models/user.model.js';
import jwt from 'jsonwebtoken';


export const verifyJWT = async (req, res, next) => {
    try {

        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1];

        const decode = jwt.verify(
            token,
            process.env.ACCESS_TOKEN_SECRET
        );

        const user = await User.findById(decode._id).select("-password");
        if (!user) {
            return res.status(401).json({
                message: "Invalid access token!"
            })
        }

        req.user = user;
        next();

    } catch (error) {
        res.status(401).json({
            message: "Invalid token!",
            error: error.message
        })
    }
};



export const isAuthorize = (...allowedRoles) => {
    return (req, res, next) => {
        try {
            if (!req.user || !allowedRoles.includes(req.user.role)) {
                return res.status(403).json({
                    message: "Forbidden: You don't have permission to access this resource."
                });
            }

            next();
        } catch (error) {
            res.status(500).json({
                message: "Internal server error!",
                error: error.message
            });
        }
    };
};
