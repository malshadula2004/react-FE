import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext'; 
import API from '../services/api'; 

// ==========================================
// 🎨 SHOPPING CART & MODAL PREMIUM CSS STYLES
// ==========================================
const CartStyles = () => (
    <style>{`
        .cart-wrapper {
            max-width: 800px;
            margin: 40px auto;
            padding: 0 24px;
            font-family: 'Inter', system-ui, sans-serif;
        }
        .cart-title {
            font-weight: 900;
            font-size: 26px;
            color: #0f172a;
            margin-bottom: 24px;
        }
        .cart-card {
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 24px;
            padding: 24px;
            box-shadow: 0 4px 25px -4px rgba(0, 0, 0, 0.02);
        }
        
        /* 📊 Table Custom UI Styling */
        .cart-table {
            width: 100%;
            border-collapse: collapse;
            text-align: left;
        }
        .table-head-row {
            border-bottom: 2px solid #f1f5f9;
            color: #94a3b8;
            font-size: 11px;
            text-transform: uppercase;
            font-weight: 800;
            letter-spacing: 0.5px;
        }
        .table-head-row th { padding: 12px 8px; }
        .table-body-row {
            border-bottom: 1px solid #f1f5f9;
            transition: background 0.2s;
        }
        .table-body-row:hover { background-color: #f8fafc; }
        .table-body-row td { padding: 16px 8px; font-size: 14px; }

        /* 🔄 Quantity Controls Engine */
        .qty-box {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
        }
        .btn-qty {
            width: 28px;
            height: 28px;
            border-radius: 8px;
            border: none;
            font-weight: 800;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s;
        }
        .btn-qty-minus { background-color: #f1f5f9; color: #334155; }
        .btn-qty-plus { background-color: #e0e7ff; color: #4f46e5; }
        .btn-qty:hover { transform: scale(1.05); opacity: 0.9; }

        /* 🗑️ Action & Core Interface Buttons */
        .btn-remove {
            background: none;
            border: none;
            color: #ef4444;
            cursor: pointer;
            font-size: 14px;
            padding: 6px;
            border-radius: 8px;
            transition: background 0.2s;
        }
        .btn-remove:hover { background-color: #fef2f2; }

        .btn-checkout {
            background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
            color: white;
            border: none;
            padding: 12px 26px;
            border-radius: 14px;
            font-weight: 700;
            font-size: 14px;
            cursor: pointer;
            box-shadow: 0 8px 16px -4px rgba(99, 102, 241, 0.3);
            transition: all 0.2s;
        }
        .btn-checkout:hover { opacity: 0.95; transform: translateY(-1px); }

        /* 💳 Payment Modern Modal Glass System */
        .modal-overlay {
            position: fixed;
            inset: 0;
            background: rgba(15, 23, 42, 0.4);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 2000;
            padding: 16px;
        }
        .modal-card {
            background: #ffffff;
            border-radius: 28px;
            padding: 28px;
            width: 100%;
            max-width: 400px;
            border: 1px solid #f1f5f9;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
        }
        
        /* 📝 Custom Form Floating Inputs */
        .form-group { margin-bottom: 16px; }
        .form-label { display: block; font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; margin-bottom: 6px; }
        .form-input {
            width: 100%;
            box-sizing: border-box;
            padding: 12px 16px;
            border-radius: 12px;
            border: 1px solid #e2e8f0;
            font-size: 14px;
            font-weight: 500;
            color: #0f172a;
            transition: border-color 0.2s;
        }
        .form-input:focus { outline: none; border-color: #4f46e5; }
    `}</style>
);

// ==========================================
// 🏠 CORE SHOPPING CART COMPONENT
// ==========================================
const Cart = () => {
    const { cartItems, updateCount, removeFromCart, clearCart } = useCart();
    const navigate = useNavigate();

    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [cardDetails, setCardDetails] = useState({
        cardName: '', cardNumber: '', expiry: '', cvv: ''
    });

    const totalBill = cartItems.reduce((acc, item) => acc + item.price * item.count, 0);

    const handleCardNumberChange = (e) => {
        const value = e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim();
        setCardDetails({ ...cardDetails, cardNumber: value.substring(0, 19) });
    };

    const handlePaymentSubmit = async (e) => {
        e.preventDefault();
        setIsProcessing(true);

        try {
            const bookIdsArray = cartItems.map(item => item._id);

            const response = await API.post('/orders', {
                books: bookIdsArray,
                total: totalBill,    
                cardDetails: {
                    cardNumber: cardDetails.cardNumber,
                    cvv: cardDetails.cvv,
                    cardName: cardDetails.cardName
                }
            });

            if (response.data.success) {
                alert(`✅ Payment Successful!\nTransaction ID: ${response.data.transactionId}`);
                clearCart(); 
                setShowPaymentModal(false);
                navigate('/home'); 
            }
        } catch (err) {
            alert("❌ Payment Failed: " + (err.response?.data?.message || "Communication error"));
        } finally {
            setIsProcessing(false);
        }
    };

    // 🛒 Empty Cart UI Layout 
    if (cartItems.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: '100px 24px', fontFamily: 'Inter, sans-serif' }}>
                <CartStyles />
                <div style={{ fontSize: '72px', marginBottom: '16px' }}>🛒</div>
                <h2 style={{ fontWeight: '800', color: '#1e293b', margin: '0 0 8px 0' }}>Your Cart is Empty</h2>
                <p style={{ color: '#64748b', fontSize: '14px', margin: '0 0 32px 0' }}>You haven't added any premium books to your catalog yet.</p>
                <Link to="/home" className="btn-checkout" style={{ textDecoration: 'none', display: 'inline-block' }}>
                    Return to Book Shop
                </Link>
            </div>
        );
    }

    return (
        <div className="cart-wrapper">
            <CartStyles />
            <h1 className="cart-title">Shopping Cart 🛒</h1>
            
            <div className="cart-card">
                <div style={{ overflowX: 'auto' }}>
                    <table className="cart-table">
                        <thead>
                            <tr className="table-head-row">
                                <th style={{ textAlign: 'left' }}>Book Name</th>
                                <th style={{ textAlign: 'center' }}>Quantity</th>
                                <th style={{ textAlign: 'right' }}>Price</th>
                                <th style={{ textAlign: 'center' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cartItems.map((item) => (
                                <tr key={item._id} className="table-body-row">
                                    <td style={{ fontWeight: '700', color: '#1e293b', maxWidth: '240px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                        {item.title}
                                    </td>
                                    
                                    <td>
                                        <div className="qty-box">
                                            <button onClick={() => updateCount(item._id, -1)} className="btn-qty btn-qty-minus">-</button>
                                            <span style={{ fontWeight: '700', color: '#0f172a', minWidth: '16px', textAlign: 'center' }}>{item.count}</span>
                                            <button onClick={() => updateCount(item._id, 1)} className="btn-qty btn-qty-plus">+</button>
                                        </div>
                                    </td>
                                    
                                    <td style={{ textAlign: 'right', fontWeight: '800', color: '#0f172a' }}>
                                        LKR {(item.price * item.count).toLocaleString()}
                                    </td>

                                    <td style={{ textAlign: 'center' }}>
                                        <button onClick={() => removeFromCart(item._id)} className="btn-remove" title="Remove Item">
                                            🗑️
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* 🧾 Bill Breakdown Summary Footer Row */}
                <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                    <div>
                        <span style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase' }}>Total Bill:</span>
                        <span style={{ fontSize: '24px', fontWeight: '900', color: '#4f46e5' }}>LKR {totalBill.toLocaleString()}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <Link to="/home" style={{ textDecoration: 'none', fontSize: '12px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase' }}>
                            Continue Shopping
                        </Link>
                        <button onClick={() => setShowPaymentModal(true)} className="btn-checkout">
                            Checkout 🚀
                        </button>
                    </div>
                </div>
            </div>

            {/* 💳 CREDIT/DEBIT CARD PAYMENT MODAL POPUP */}
            {showPaymentModal && (
                <div className="modal-overlay">
                    <div className="modal-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h2 style={{ margin: 0, fontWeight: '900', fontSize: '18px', color: '#0f172a' }}>Secure Payment 🔒</h2>
                            <button onClick={() => setShowPaymentModal(false)} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '18px', fontWeight: 'bold' }}>✕</button>
                        </div>

                        {/* 💳 Premium Virtual Card Graphics Engine */}
                        <div style={{
                            background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
                            padding: '20px', borderRadius: '20px', color: 'white', marginBottom: '24px',
                            boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.3)', position: 'relative'
                        }}>
                            <div style={{ fontSize: '9px', fontWeight: '800', color: '#6366f1', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '16px' }}>E-Book Sky Merchant</div>
                            <div style={{ fontSize: '18px', fontFamily: 'monospace', tracking: '2px', marginBottom: '20px', letterSpacing: '1.5px' }}>
                                {cardDetails.cardNumber || "•••• •••• •••• ••••"}
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <span style={{ display: 'block', fontSize: '8px', color: '#475569', fontWeight: '700' }}>CARDHOLDER</span>
                                    <span style={{ fontSize: '11px', fontWeight: '700', tracking: '0.5px', textTransform: 'uppercase', display: 'inline-block', maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                        {cardDetails.cardName || "YOUR NAME"}
                                    </span>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <span style={{ display: 'block', fontSize: '8px', color: '#475569', fontWeight: '700' }}>EXPIRES</span>
                                    <span style={{ fontSize: '11px', fontWeight: '700', fontFamily: 'monospace' }}>{cardDetails.expiry || "MM/YY"}</span>
                                </div>
                            </div>
                        </div>

                        {/* 📝 Card Payment Inputs Form */}
                        <form onSubmit={handlePaymentSubmit}>
                            <div className="form-group">
                                <label className="form-label">Cardholder Name</label>
                                <input type="text" required value={cardDetails.cardName} onChange={e => setCardDetails({...cardDetails, cardName: e.target.value})} className="form-input" placeholder="e.g. Malsha Wijesiri" />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Card Number</label>
                                <input type="text" required value={cardDetails.cardNumber} onChange={handleCardNumberChange} className="form-input" style={{ fontFamily: 'monospace' }} placeholder="1234 5678 1234 5678" maxLength="19" />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '24px' }}>
                                <div>
                                    <label className="form-label">Expiry Date</label>
                                    <input type="text" required value={cardDetails.expiry} onChange={e => setCardDetails({...cardDetails, expiry: e.target.value.substring(0, 5)})} className="form-input" placeholder="MM/YY" maxLength="5" />
                                </div>
                                <div>
                                    <label className="form-label">CVV / CVC</label>
                                    <input type="password" required value={cardDetails.cvv} onChange={e => setCardDetails({...cardDetails, cvv: e.target.value.replace(/\D/g, '').substring(0, 3)})} className="form-input" placeholder="•••" maxLength="3" />
                                </div>
                            </div>

                            <button 
                                type="submit" 
                                disabled={isProcessing}
                                className="btn-checkout"
                                style={{ width: '100%', padding: '14px 0', opacity: isProcessing ? 0.6 : 1, cursor: isProcessing ? 'not-allowed' : 'pointer' }}
                            >
                                {isProcessing ? '⏳ Processing...' : `Pay LKR ${totalBill.toLocaleString()} Now`}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;