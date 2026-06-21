import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext'; 

// ==========================================
// 🎨 NAVBAR INJECTABLE PREMIUM CSS STYLES
// ==========================================
const NavbarStyles = () => (
    <style>{`
        .nav-container {
            position: sticky;
            top: 0;
            z-index: 1000;
            background: rgba(255, 255, 255, 0.85);
            backdrop-filter: blur(14px);
            -webkit-backdrop-filter: blur(14px);
            border-bottom: 1px solid rgba(226, 232, 240, 0.8);
            box-shadow: 0 4px 20px -4px rgba(0, 0, 0, 0.03);
            font-family: 'Inter', system-ui, sans-serif;
        }
        .nav-wrapper {
            max-width: 1280px;
            margin: 0 auto;
            padding: 16px 24px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .nav-logo {
            display: flex;
            align-items: center;
            gap: 10px;
            text-decoration: none;
            font-weight: 900;
            font-size: 20px;
            color: #0f172a;
            letter-spacing: -0.5px;
        }
        .nav-logo-text {
            background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .nav-links-wrap {
            display: flex;
            align-items: center;
            gap: 24px;
        }
        .nav-link {
            text-decoration: none;
            color: #64748b;
            font-size: 14px;
            font-weight: 600;
            transition: color 0.2s ease;
            display: flex;
            align-items: center;
            gap: 6px;
        }
        .nav-link:hover {
            color: #4f46e5;
        }
        .nav-divider {
            width: 1px;
            height: 20px;
            background-color: #e2e8f0;
        }
        .btn-admin-dashboard {
            text-decoration: none;
            background: #f59e0b;
            color: #ffffff;
            padding: 8px 16px;
            border-radius: 12px;
            font-size: 13px;
            font-weight: 700;
            box-shadow: 0 4px 12px rgba(245, 158, 11, 0.2);
            transition: all 0.2s;
        }
        .btn-admin-dashboard:hover {
            background: #d97706;
            transform: translateY(-1px);
        }
        .user-badge {
            font-size: 12px;
            font-weight: 700;
            color: #4f46e5;
            background-color: #f0f3ff;
            padding: 6px 14px;
            border-radius: 20px;
            border: 1px solid #e0e7ff;
        }
        .btn-nav-logout {
            border: 1px solid #fca5a5;
            background-color: #fff5f5;
            color: #ef4444;
            padding: 8px 16px;
            border-radius: 12px;
            font-size: 13px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .btn-nav-logout:hover {
            background-color: #ef4444;
            color: white;
            box-shadow: 0 6px 12px rgba(239, 68, 68, 0.15);
        }
        .btn-nav-login {
            text-decoration: none;
            background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
            color: white;
            padding: 9px 20px;
            border-radius: 12px;
            font-size: 13px;
            font-weight: 700;
            box-shadow: 0 6px 14px rgba(79, 70, 229, 0.2);
            transition: all 0.2s;
        }
        .btn-nav-login:hover {
            opacity: 0.95;
            transform: translateY(-1px);
        }
    `}</style>
);

// ==========================================
// 🏠 CORE NAVBAR COMPONENT
// ==========================================
const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    return (
        <div className="nav-container">
            {/* Styles Injector */}
            <NavbarStyles />
            
            <div className="nav-wrapper">
                {/* 📚 BRAND LOGO */}
                <Link to="/home" className="nav-logo">
                    <span>📚</span>
                    <span>
                        <span className="nav-logo-text">E-BOOK</span> SKY
                    </span>
                </Link>
                
                {/* 🔗 NAVIGATION LINKS */}
                <div className="nav-links-wrap">
                    <Link to="/home" className="nav-link">Home</Link>
                    
                    <Link to="/cart" className="nav-link">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                        </svg>
                        Cart
                    </Link>
                    
                    {/* Admin Dashboard Control Badge */}
                    {user?.role === 'admin' && (
                        <Link to="/dashboard" className="btn-admin-dashboard">
                            Dashboard
                        </Link>
                    )}

                    <div className="nav-divider"></div>

                    {/* USER CONSOLE (LOGIN / LOGOUT) */}
                    {user ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <span className="user-badge">Hi, {user.name}</span>
                            <button 
                                onClick={() => { logout(); navigate('/login'); }} 
                                className="btn-nav-logout"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="btn-nav-login">
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Navbar;