// src/context/ProtectedRoute.tsx

import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";

interface Props {
    children: ReactNode;
    requiredRole?: string | string[];
}

export default function ProtectedRoute({ children, requiredRole }: Props) {
    const { user, loading, isAuthenticated } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-white">
                Loading...
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // Role-based protection
    if (requiredRole) {
        const roles = Array.isArray(requiredRole)
            ? requiredRole
            : [requiredRole];

        if (!user?.role || !roles.includes(user.role)) {
            return (
                <div className="min-h-screen flex items-center justify-center text-red-400">
                    Access Denied
                </div>
            );
        }
    }

    return <>{children}</>;
}
