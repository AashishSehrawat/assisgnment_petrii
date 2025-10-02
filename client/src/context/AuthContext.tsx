// src/context/AuthContext.tsx
import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";
import axios from "axios";
import { toast } from "sonner";

interface User {
    _id: string;
    name: string;
    email: string;
    role: "researcher" | "admin";
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (data: {
        name: string;
        email: string;
        password: string;
        role: "researcher" | "admin";
    }) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: any }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    // Fetch current user if session/cookie exists
    const fetchUser = async () => {
        try {
            const res = await axios.get(
                `${import.meta.env.VITE_SERVER_URI}/api/auth/me`,
                { withCredentials: true }
            );
            if (res.data.success) {
                setUser(res.data.user);
            } else {
                setUser(null);
            }
        } catch {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUser();
    }, []);

    // Login wrapper
    const login = async (email: string, password: string) => {
        const res = await axios.post(
            `${import.meta.env.VITE_SERVER_URI}/api/auth/login`,
            { email, password },
            { withCredentials: true }
        );
        if (res.data.success) {
            setUser(res.data.data);
            localStorage.setItem("user", JSON.stringify(res.data.data)); 
            return res.data.data;
        }

        return null;
    };

    // Register wrapper
    const register = async (data: {
        name: string;
        email: string;
        password: string;
        role: "researcher" | "admin";
    }) => {
        const res = await axios.post(
            `${import.meta.env.VITE_SERVER_URI}/api/auth/register`,
            data,
            { withCredentials: true }
        );
        if (res.data.success) {
            setUser(res.data.data);
        }
    };

    // Logout wrapper
    const logout = async () => {
        await axios.post(
            `${import.meta.env.VITE_SERVER_URI}/api/auth/logout`,
            {},
            { withCredentials: true }
        );
        setUser(null);
        toast.success("Logout Success")
    };

    return (
        <AuthContext.Provider
            value={{ user, loading, login, register, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
    return ctx;
};
