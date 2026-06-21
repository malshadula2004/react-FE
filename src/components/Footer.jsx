import React from 'react';
import { Link } from 'react-router-dom';

// ==========================================
// 🎨 FOOTER PREMIUM MODERN CSS STYLES
// ==========================================
const FooterStyles = () => (
    <style>{`
        .premium-footer {
            background: #0f172a;
            color: #94a3b8;
            padding: 48px 24px 24px 24px;
            margin-top: 80px;
            border-top: 1px solid #1e293b;
            font-family: 'Inter', system-ui, sans-serif;
        }
        .footer-container {
            max-width: 1280px;
            margin: 0 auto;
        }
        .footer-top-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 24px;
            padding-bottom: 32px;
            border-bottom: 1px solid #1e293b;
        }
        .footer-brand {
            display: flex;
            flex-direction: column;
            gap: 6px;
        }
        .footer-logo {
            font-weight: 900;
            font-size: 20px;
            color: #ffffff;
            letter-spacing: -0.5px;
            text-decoration: none;
        }
        .footer-logo-span {
            background: linear-gradient(135deg, #a5b4fc 0%, #c084fc 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .footer-tagline {
            font-size: 13px;
            color: #64748b;
            margin: 0;
        }
        .footer-links {
            display: flex;
            gap: 24px;
        }
        .footer-link-item {
            text-decoration: none;
            color: #94a3b8;
            font-size: 13px;
            font-weight: 600;
            transition: color 0.2s ease;
        }
        .footer-link-item:hover {
            color: #c084fc;
        }
        .footer-bottom-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 16px;
            padding-top: 24px;
            font-size: 12px;
            color: #475569;
        }
        .footer-copy {
            margin: 0;
            font-weight: 500;
        }
        .footer-credits {
            margin: 0;
            font-weight: 700;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            font-size: 10px;
            color: #64748b;
        }
    `}</style>
);

// ==========================================
// 🏠 CORE FOOTER COMPONENT
// ==========================================
const Footer = () => {
    return (
        <footer className="premium-footer">
            <FooterStyles />
            
            <div className="footer-container">
                {/* Upper Section: Brand and Quick Links */}
                <div className="footer-top-row">
                    <div className="footer-brand">
                        <Link to="/home" className="footer-logo">
                            📚 <span className="footer-logo-span">E-BOOK</span> SKY
                        </Link>
                        <p className="footer-tagline">Your premium gateway to digital knowledge and curation.</p>
                    </div>
                    
                    <div className="footer-links">
                        <Link to="/home" className="footer-link-item">Store</Link>
                        <Link to="/cart" className="footer-link-item">Cart</Link>
                        <a href="#privacy" className="footer-link-item">Privacy Policy</a>
                    </div>
                </div>

                {/* Lower Section: Copyright and Meta Data */}
                <div className="footer-bottom-row">
                    <p className="footer-copy">
                        © {new Date().getFullYear()} E-Book Sky Store. All Rights Reserved.
                    </p>
                    <p className="footer-credits">
                        Designed Privately ⚡
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;