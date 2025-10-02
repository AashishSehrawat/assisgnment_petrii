import { Button } from "./ui/button";
import { Database } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Header = () => {
    const navigate = useNavigate();
    const { user, loading, logout } = useAuth();


    if (loading) return null;

    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2">
                        <Database className="h-8 w-8 text-blue-900" />
                        <span className="text-xl font-semibold text-foreground">ResearchData</span>
                    </Link>
                    <div className="flex items-center gap-3">
                        {user ? (
                            <>
                                <Button variant="ghost" className="bg-blue-900 text-white transition-all" onClick={() => navigate("/dashboard")}>Dashboard</Button>
                                <Button variant="ghost" className="bg-blue-900 text-white transition-all" onClick={async () => await logout()}>Logout</Button>
                            </>
                        ) : (
                            <>
                                <Button variant="ghost" className="bg-blue-900 text-white transition-all" onClick={() => navigate("/login")}>Login</Button>
                                <Button variant="ghost" className="bg-blue-900 text-white transition-all" onClick={() => navigate("/register")}>Sign Up</Button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;