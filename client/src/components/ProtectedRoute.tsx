import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { toast } from "sonner"

const UserRoute = () => {
    const { user, loading } = useAuth()
    if (loading) {
        return <p>Loading...</p>; // or a spinner component
    }
    if (!user) {
        toast.error("You are not logged in")
        return <Navigate to="/login" />
    }
    return <Outlet />
}


const AdminRoute = () => {
    const { user, loading } = useAuth()
    if (loading) {
        return <p>Loading...</p>; // or a spinner component
    }
    if (!user) {
        toast.error("You are not logged in")
        return <Navigate to="/login" />
    }
    if (user.role !== "admin") {
        toast.error("You are not authorized to access this page")
        return <Navigate to="/login" />
    }
    return <Outlet />
}

export { UserRoute, AdminRoute }

