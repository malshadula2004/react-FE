import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
// නිවැරදි කරන ලද import පාර 👇
import { AuthContext } from '../context/AuthContext'; 

const ProtectedRoute = ({ children, adminOnly = false }) => {
    const { user } = useContext(AuthContext);

    // 1. පරිශීලකයා ලොග් වී නැත්නම් කෙලින්ම Login පිටුවට හරවා යවයි
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // 2. Admin කෙනෙක් නොවන කෙනෙක් Admin පිටුවකට යන්න හැදුවොත් Home පිටුවට හරවා යවයි
    if (adminOnly && user.role !== 'admin') {
        return <Navigate to="/home" replace />;
    }

    return children;
};

export default ProtectedRoute;