import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [auth, setAuth] = useState({
        user: null,
        token: ""
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const data = localStorage.getItem("auth");
        if (data) {
            try {
                const parsedData = JSON.parse(data);
                setAuth({
                    user: parsedData.user,
                    token: parsedData.token
                });
            } catch (error) {
                console.error("Failed to parse auth data:", error);
            }
        }
        setLoading(false);
    }, []);

    return (
        <AuthContext.Provider value={[auth, setAuth, loading]}>
            {children}
        </AuthContext.Provider>
    );
};

// Custom hook
export const useAuth = () => useContext(AuthContext);
