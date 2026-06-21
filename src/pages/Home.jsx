import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api'; 
import { useCart } from '../context/CartContext'; 

// ==========================================
// 1. GLOBAL MODERN STYLES & ANIMATIONS
// ==========================================
const GlobalStyles = () => (
    <style>{`
        /* Global Reset & Typography */
        body {
            font-family: 'Inter', system-ui, -apple-system, sans-serif;
            background-color: #f8fafc;
            color: #0f172a;
            margin: 0;
        }

        /* 🛒 Responsive Grid - එක පේළියකට 4ක් එන්න හදපු කොටස */
        .books-grid {
            display: grid;
            grid-template-columns: repeat(1, minmax(0, 1fr)); /* Phone */
            gap: 24px;
        }
        @media (min-width: 640px) {
            .books-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } /* Tablet */
        }
        @media (min-width: 1024px) {
            .books-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } /* Desktop (හරියටම පේළියට 4යි) */
        }

        /* Smooth Micro-Interactions */
        .premium-card {
            background: #ffffff;
            border: 1px solid #f1f5f9;
            border-radius: 24px;
            box-shadow: 0 4px 20px -4px rgba(0, 0, 0, 0.02);
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            display: flex;
            flex-direction: column;
            height: 100%;
            overflow: hidden;
            position: relative;
        }
        .premium-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 20px 40px -15px rgba(99, 102, 241, 0.12);
            border-color: #e2e8f0;
        }
        .premium-card:hover .card-img {
            transform: scale(1.06);
        }

        /* Dynamic Typography Controls */
        .text-clamp-title {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;  
            overflow: hidden;
            font-weight: 800;
            color: #1e293b;
            font-size: 16px;
            line-height: 1.4;
            margin: 0 0 6px 0;
        }
        .text-clamp-desc {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;  
            overflow: hidden;
            color: #64748b;
            font-size: 13px;
            line-height: 1.6;
            margin: 0 0 20px 0;
        }

        /* UI Buttons Custom Engine */
        .btn {
            border: none;
            border-radius: 14px;
            padding: 12px 0;
            font-weight: 700;
            font-size: 13px;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
        }
        .btn:active {
            transform: scale(0.96);
        }
        .btn-cart {
            background-color: #f0f3ff;
            color: #4f46e5;
        }
        .btn-cart:hover {
            background-color: #e0e7ff;
        }
        .btn-buy {
            background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
            color: white;
            box-shadow: 0 8px 16px -4px rgba(99, 102, 241, 0.3);
        }
        .btn-buy:hover {
            opacity: 0.95;
            box-shadow: 0 12px 20px -4px rgba(99, 102, 241, 0.45);
        }

        /* Advanced Toast & Ambient Animations */
        @keyframes toastUp {
            0% { transform: translateY(30px); opacity: 0; }
            100% { transform: translateY(0); opacity: 1; }
        }
        @keyframes ambientFluid {
            0%, 100% { transform: scale(1) translate(0px, 0px); }
            50% { transform: scale(1.15) translate(20px, -30px); }
        }
        .toast-active {
            animation: toastUp 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        .bg-blob-1 {
            animation: ambientFluid 10s infinite alternate ease-in-out;
        }
        .bg-blob-2 {
            animation: ambientFluid 14s infinite alternate-reverse ease-in-out;
        }
    `}</style>
);

// ==========================================
// 2. CUSTOM TOAST NOTIFICATION COMPONENT
// ==========================================
const ToastNotification = ({ message, show, onClose }) => {
    useEffect(() => {
        if (show) {
            const timer = setTimeout(() => onClose(), 3000);
            return () => clearTimeout(timer);
        }
    }, [show, onClose]);

    if (!show) return null;

    return (
        <div className="toast-active" style={{
            position: 'fixed', bottom: '24px', right: '24px', zIndex: 1000,
            maxWidth: '360px', width: 'calc(100% - 48px)', backgroundColor: '#0f172a',
            color: 'white', padding: '16px', borderRadius: '18px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', border: '1px solid #1e293b',
            display: 'flex', alignItems: 'center', gap: '12px'
        }}>
            <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.12)', color: '#10b981', padding: '8px', borderRadius: '10px', display: 'flex' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
            </div>
            <div style={{ flex: 1, overflow: 'hidden' }}>
                <p style={{ margin: 0, fontSize: '10px', fontWeight: '800', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Success</p>
                <p style={{ margin: '2px 0 0 0', fontSize: '13px', fontWeight: '500', color: '#f8fafc', overflow: 'hidden', textTransform: 'ellipsis', whiteSpace: 'nowrap' }}>{message}</p>
            </div>
            <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', display: 'flex', padding: '4px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        </div>
    );
};

// ==========================================
// 3. BOOK CARD COMPONENT
// ==========================================
const BookCard = ({ book, onSuccess }) => {
    const { addToCart } = useCart(); 
    const navigate = useNavigate();
    
    const handleAddToCart = (e) => {
        e.preventDefault();
        addToCart(book); 
        onSuccess(`"${book.title}" added to cart!`); 
    };

    const handleBuyNow = (e) => {
        e.preventDefault();
        addToCart(book); 
        navigate('/cart'); 
    };

    return (
        <div className="premium-card">
            {/* Image Section */}
            <div style={{ width: '100%', height: '260px', backgroundColor: '#f8fafc', overflow: 'hidden', position: 'relative' }}>
                <img 
                    src={book.imageUrl || "https://placehold.co/400x600?text=No+Cover"} 
                    alt={book.title} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    className="card-img"
                />
                <span style={{
                    position: 'absolute', top: '12px', right: '12px', padding: '6px 10px',
                    backgroundColor: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(8px)',
                    borderRadius: '10px', fontSize: '10px', fontWeight: '800', color: '#0f172a',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                }}>
                    {book.genre || 'General'}
                </span>
            </div>
            
            {/* Details Content Section */}
            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <span style={{ fontSize: '11px', fontWeight: '700', color: '#4f46e5', textTransform: 'uppercase', marginBottom: '4px', letterSpacing: '0.3px' }}>
                    {book.author}
                </span>
                
                <h3 className="text-clamp-title">{book.title}</h3>
                <p className="text-clamp-desc">{book.description || 'No description available.'}</p>
                
                {/* Price Label Wrap */}
                <div style={{ paddingTop: '14px', borderTop: '1px solid #f8fafc', marginBottom: '16px' }}>
                    <span style={{ color: '#94a3b8', fontSize: '10px', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>Price</span>
                    <span style={{ color: '#0f172a', fontWeight: '900', fontSize: '19px' }}>
                        LKR {book.price?.toLocaleString()}
                    </span>
                </div>

                {/* Actions Button Row */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: 'auto' }}>
                    <button onClick={handleAddToCart} className="btn btn-cart">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                        </svg>
                        + Cart
                    </button>
                    <button onClick={handleBuyNow} className="btn btn-buy">
                        Buy Now ⚡
                    </button>
                </div>
            </div>
        </div>
    );
};

// ==========================================
// 4. MAIN APP COMPONENT (ROOT)
// ==========================================
const App = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState({ show: false, message: '' });

    useEffect(() => {
        API.get('/books')
            .then(res => {
                setBooks(res.data); 
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to sync books inventory:", err);
                setLoading(false);
            });
    }, []);

    const showSuccessToast = (msg) => {
        setToast({ show: true, message: msg });
    };

    return (
        <div style={{ minHeight: '100vh', paddingBottom: '60px' }}>
            {/* Inject Global Styles Engine */}
            <GlobalStyles />
            
            {/* Global Flash Toast System */}
            <ToastNotification 
                show={toast.show} 
                message={toast.message} 
                onClose={() => setToast({ ...toast, show: false })} 
            />

            {/* Central Master Container */}
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '48px 24px' }}>

                {/* HERO BANNER SECTION */}
                <div style={{
                    position: 'relative', overflow: 'hidden', borderRadius: '28px', color: 'white',
                    padding: '40px', background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 60%, #2e1045 100%)',
                    boxShadow: '0 20px 40px -10px rgba(15, 23, 42, 0.25)', marginBottom: '50px',
                    border: '1px solid #1e293b'
                }}>
                    {/* Animated Backdrops */}
                    <div className="bg-blob-1" style={{ position: 'absolute', top: '-20%', right: '-10%', width: '350px', height: '350px', background: '#4f46e5', borderRadius: '50%', filter: 'blur(90px)', opacity: 0.18, pointerEvents: 'none' }}></div>
                    <div className="bg-blob-2" style={{ position: 'absolute', bottom: '-20%', left: '-10%', width: '350px', height: '350px', background: '#ec4899', borderRadius: '50%', filter: 'blur(90px)', opacity: 0.12, pointerEvents: 'none' }}></div>

                    <div style={{ position: 'relative', zIndex: 10, maxWidth: '600px' }}>
                        <span style={{
                            display: 'inline-block', backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                            padding: '5px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: '700', color: '#a5b4fc',
                            textTransform: 'uppercase', marginBottom: '16px', letterSpacing: '0.5px'
                        }}>
                            ✨ Premium E-Book Store
                        </span>
                        <h1 style={{ margin: '0 0 16px 0', fontSize: '36px', fontWeight: '900', lineHeight: '1.2', letterSpacing: '-0.5px' }}>
                            Discover Your Next <br />
                            <span style={{ background: 'linear-gradient(to right, #c084fc, #f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Great Masterpiece</span>
                        </h1>
                        <p style={{ margin: '0 0 24px 0', color: '#94a3b8', fontSize: '14px', lineHeight: '1.6' }}>
                            Instantly view, add to cart, or purchase curated educational volumes and source materials effortlessly.
                        </p>
                    </div>
                </div>

                {/* FILTER / ROW ROW HEADER */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0', paddingBottom: '16px', marginBottom: '32px' }}>
                    <h2 style={{ margin: 0, fontWeight: '900', fontSize: '22px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ padding: '4px 8px', backgroundColor: '#fef3c7', color: '#d97706', borderRadius: '10px', fontSize: '14px' }}>⚡</span> Storefront Catalogue
                    </h2>
                    <span style={{ fontSize: '12px', fontWeight: '700', color: '#64748b', backgroundColor: 'white', border: '1px solid #e2e8f0', padding: '6px 14px', borderRadius: '10px' }}>
                        Books: <span style={{ color: '#4f46e5', fontWeight: '900' }}>{books.length}</span>
                    </span>
                </div>

                {/* CONDITIONAL RENDERING GRID AREA */}
                {loading ? (
                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '100px 0', gap: '12px' }}>
                        <div style={{ width: '36px', height: '36px', border: '3.5px solid #4f46e5', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                        <p style={{ margin: 0, fontSize: '11px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase' }}>Loading Inventory...</p>
                    </div>
                ) : books.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '24px', maxWidth: '360px', margin: '0 auto' }}>
                        <div style={{ fontSize: '36px', marginBottom: '12px' }}>📬</div>
                        <h4 style={{ margin: '0 0 4px 0', fontWeight: '700', color: '#1e293b' }}>No Books Found</h4>
                        <p style={{ margin: 0, fontSize: '12px', color: '#94a3b8' }}>The digital library index is currently empty.</p>
                    </div>
                ) : (
                    /* 📚 මෙන්න මෙතනට තමයි .books-grid class එක දාලා හරියටම 4ක් එන්න හැදුවේ */
                    <div className="books-grid">
                        {books.map(book => (
                            <div key={book._id}>
                                <BookCard book={book} onSuccess={showSuccessToast} />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default App;