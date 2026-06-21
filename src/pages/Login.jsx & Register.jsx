import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';

// ==========================================
// 🎨 Custom CSS Styles injection (Pure JS)
// ==========================================
const injectCustomStyles = () => {
    if (document.getElementById('auth-page-styles')) return;

    const styleElement = document.createElement('style');
    styleElement.id = 'auth-page-styles';
    styleElement.innerHTML = `
        .auth-container {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: space-between;
            background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            padding: 24px;
            box-sizing: border-box;
        }

        .auth-card {
            width: 100%;
            max-width: 420px;
            background: #ffffff;
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.03);
            border: 1px solid rgba(241, 245, 249, 0.8);
            margin-top: auto;
            margin-bottom: auto;
            box-sizing: border-box;
        }

        .auth-header {
            text-align: center;
            margin-bottom: 32px;
        }

        .auth-title {
            font-size: 30px;
            font-weight: 700;
            margin: 0 0 10px 0;
            background: linear-gradient(to right, #9333ea, #4f46e5);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            letter-spacing: -0.5px;
        }

        .auth-subtitle {
            font-size: 14px;
            color: #64748b;
            margin: 0;
        }

        .form-space {
            display: flex;
            flex-direction: column;
            gap: 20px;
        }

        .form-group {
            display: flex;
            flex-direction: column;
            gap: 6px;
        }

        .form-group label {
            font-size: 14px;
            font-weight: 500;
            color: #334155;
        }

        .form-group input, .form-group select {
            width: 100%;
            padding: 12px 16px;
            border-radius: 12px;
            border: 1px solid #cbd5e1;
            background-color: #ffffff;
            font-size: 15px;
            color: #1e293b;
            outline: none;
            transition: all 0.2s ease;
            box-sizing: border-box;
        }

        .form-group input::placeholder {
            color: #94a3b8;
        }

        .form-group input:focus, .form-group select:focus {
            border-color: #9333ea;
            box-shadow: 0 0 0 4px rgba(147, 51, 234, 0.12);
        }

        /* Modern Custom Select Arrow */
        .form-group select {
            appearance: none;
            background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>");
            background-repeat: no-repeat;
            background-position: right 16px center;
            background-size: 16px;
            padding-right: 40px;
        }

        .auth-btn {
            width: 100%;
            background: linear-gradient(to right, #9333ea, #4f46e5);
            color: #ffffff;
            border: none;
            padding: 14px;
            border-radius: 12px;
            font-size: 15px;
            font-weight: 600;
            cursor: pointer;
            box-shadow: 0 10px 15px -3px rgba(147, 51, 234, 0.25);
            transition: all 0.15s ease;
            margin-top: 8px;
        }

        .auth-btn:hover {
            opacity: 0.95;
            box-shadow: 0 12px 20px -3px rgba(147, 51, 234, 0.35);
        }

        .auth-btn:active {
            transform: scale(0.98);
        }

        .auth-footer-text {
            text-align: center;
            margin-top: 28px;
            font-size: 14px;
            color: #475569;
        }

        .auth-footer-text a {
            color: #9333ea;
            text-decoration: none;
            font-weight: 600;
        }

        .auth-footer-text a:hover {
            text-decoration: underline;
        }

        .global-auth-footer {
            width: 100%;
            text-align: center;
            font-size: 12px;
            color: #94a3b8;
            padding: 16px 0;
            letter-spacing: 0.5px;
        }
    `;
    document.head.appendChild(styleElement);
};

// ==========================================
// 🔑 Login Component
// ==========================================
export const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    // පිටුව ලෝඩ් වෙනකොටම css ස්ටයිල් ටික ඇතුලත් කරනවා
    useEffect(() => {
        injectCustomStyles();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post('/auth/login', { email, password });
            login(res.data, res.data.token);
            const userRole = res.data.role || res.data.user?.role;

            if (userRole === 'admin') {
                navigate('/dashboard');
            } else {
                navigate('/home');
            }
        } catch (err) {
            alert(err.response?.data?.message || 'ලොග් වීමට නොහැකි විය!');
        }
    };

    return (
        <div className="auth-container">
            {/* Top Spacer */}
            <div></div>

            <div className="auth-card">
                <div className="auth-header">
                    <h2 className="auth-title">Welcome Back</h2>
                    <p className="auth-subtitle">Log in to access your digital library</p>
                </div>

                <form onSubmit={handleSubmit} className="form-space">
                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            placeholder="name@example.com"
                        />
                    </div>
                    
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            placeholder="••••••••"
                        />
                    </div>

                    <button type="submit" className="auth-btn">Sign In</button>
                </form>

                <div className="auth-footer-text">
                    New around here?{' '}
                    <Link to="/register">Create Account</Link>
                </div>
            </div>

            <footer className="global-auth-footer">
                © 2026 E-Book Sky Store. All Rights Reserved. Designed Privately.
            </footer>
        </div>
    );
};

// ==========================================
// 📝 Register Component
// ==========================================
export const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('customer');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    // පිටුව ලෝඩ් වෙනකොටම css ස්ටයිල් ටික ඇතුලත් කරනවා
    useEffect(() => {
        injectCustomStyles();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post('/auth/register', { name, email, password, role });
            login(res.data, res.data.token);

            if (role === 'admin') {
                navigate('/dashboard');
            } else {
                navigate('/home');
            }
        } catch (err) {
            alert(err.response?.data?.message || 'ලියාපදිංචි වීමට නොහැකි විය!');
        }
    };

    return (
        <div className="auth-container">
            {/* Top Spacer */}
            <div></div>

            <div className="auth-card">
                <div className="auth-header">
                    <h2 className="auth-title">Create Account</h2>
                    <p className="auth-subtitle">Join E-Book Sky Store today</p>
                </div>

                <form onSubmit={handleSubmit} className="form-space">
                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder="John Doe"
                        />
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            placeholder="name@example.com"
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            placeholder="••••••••"
                        />
                    </div>

                    <div className="form-group">
                        <label>Account Role Type</label>
                        <select value={role} onChange={e => setRole(e.target.value)}>
                            <option value="customer">Standard User (Customer)</option>
                            <option value="admin">Administrator (Control Panel)</option>
                        </select>
                    </div>

                    <button type="submit" className="auth-btn">Sign Up</button>
                </form>

                <div className="auth-footer-text">
                    Have an account?{' '}
                    <Link to="/login">Log In</Link>
                </div>
            </div>

            <footer className="global-auth-footer">
                © 2026 E-Book Sky Store. All Rights Reserved. Designed Privately.
            </footer>
        </div>
    );
};