import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

// ==========================================
// 🎨 Custom Dashboard CSS injection (Pure JS)
// ==========================================
const injectDashboardStyles = () => {
    if (document.getElementById('dashboard-page-styles')) return;

    const styleElement = document.createElement('style');
    styleElement.id = 'dashboard-page-styles';
    styleElement.innerHTML = `
        .dash-body {
            min-height: 100vh;
            background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%);
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 40px 20px;
            box-sizing: border-box;
            position: relative;
            overflow: hidden;
        }

        /* Ambient background glows */
        .dash-body::before {
            content: '';
            position: absolute;
            top: -100px;
            left: -100px;
            width: 300px;
            height: 300px;
            background: rgba(147, 51, 234, 0.15);
            border-radius: 50%;
            filter: blur(80px);
            pointer-events: none;
        }

        .dash-body::after {
            content: '';
            position: absolute;
            bottom: -100px;
            right: -100px;
            width: 300px;
            height: 300px;
            background: rgba(16, 185, 129, 0.12);
            border-radius: 50%;
            filter: blur(80px);
            pointer-events: none;
        }

        .dash-card {
            width: 100%;
            max-width: 680px;
            background: rgba(15, 23, 42, 0.65);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(51, 65, 85, 0.8);
            padding: 40px;
            border-radius: 24px;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
            box-sizing: border-box;
            z-index: 1;
        }

        .dash-header-flex {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-b: 1px solid #334155;
            padding-bottom: 24px;
            margin-bottom: 32px;
            flex-wrap: wrap;
            gap: 16px;
        }

        .dash-title {
            font-size: 28px;
            font-weight: 800;
            margin: 0 0 6px 0;
            background: linear-gradient(to right, #ffffff, #cbd5e1, #94a3b8);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            letter-spacing: -0.5px;
        }

        .dash-subtitle {
            font-size: 14px;
            color: #94a3b8;
            margin: 0;
        }

        .back-store-btn {
            background: rgba(30, 41, 59, 0.6);
            border: 1px solid #475569;
            color: #cbd5e1;
            padding: 8px 14px;
            border-radius: 10px;
            font-size: 13px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
            text-decoration: none;
        }

        .back-store-btn:hover {
            background: #1e293b;
            color: #ffffff;
            border-color: #64748b;
        }

        .dash-form {
            display: flex;
            flex-direction: column;
            gap: 24px;
        }

        .dash-group {
            display: flex;
            flex-direction: column;
            gap: 8px;
        }

        .dash-grid-2 {
            display: grid;
            grid-template-columns: 1fr;
            gap: 24px;
        }

        @media (min-width: 600px) {
            .dash-grid-2 {
                grid-template-columns: 1fr 1fr;
            }
        }

        .dash-group label {
            font-size: 12px;
            font-weight: 700;
            color: #cbd5e1;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        .dash-group input, .dash-group textarea, .dash-group select {
            width: 100%;
            padding: 14px 16px;
            border-radius: 12px;
            border: 1px solid #334155;
            background: rgba(2, 6, 23, 0.5);
            color: #ffffff;
            font-size: 15px;
            outline: none;
            transition: all 0.2s ease;
            box-sizing: border-box;
        }

        .dash-group input::placeholder, .dash-group textarea::placeholder {
            color: #475569;
        }

        .dash-group input:focus, .dash-group textarea:focus, .dash-group select:focus {
            border-color: #6366f1;
            box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.15);
        }

        .dash-group textarea {
            resize: none;
        }

        /* Upload wrapper */
        .upload-row {
            display: flex;
            flex-direction: column;
            gap: 16px;
            background: rgba(2, 6, 23, 0.3);
            border: 1px solid #334155;
            padding: 16px;
            border-radius: 12px;
            align-items: flex-start;
        }

        @media (min-width: 500px) {
            .upload-row {
                flex-direction: row;
                align-items: center;
            }
        }

        .file-input-custom {
            font-size: 14px;
            color: #94a3b8;
        }

        .file-input-custom::-webkit-file-upload-button {
            background: #4f46e5;
            border: none;
            color: #ffffff;
            padding: 8px 16px;
            border-radius: 8px;
            font-weight: 700;
            font-size: 12px;
            cursor: pointer;
            margin-right: 12px;
            text-transform: uppercase;
            transition: background 0.2s;
        }

        .file-input-custom::-webkit-file-upload-button:hover {
            background: #4338ca;
        }

        .preview-box {
            display: flex;
            align-items: center;
            gap: 12px;
            background: #0f172a;
            padding: 8px 12px;
            border-radius: 10px;
            border: 1px solid #334155;
            margin-left: 0;
        }

        @media (min-width: 500px) {
            .preview-box {
                margin-left: auto;
            }
        }

        .preview-img {
            width: 48px;
            height: 64px;
            object-fit: cover;
            border-radius: 6px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.3);
        }

        .preview-status {
            font-size: 10px;
            font-weight: 700;
            color: #34d399;
            text-transform: uppercase;
            margin: 0;
        }

        .preview-tag {
            font-size: 12px;
            color: #94a3b8;
            margin: 2px 0 0 0;
        }

        /* Dropdown custom */
        .select-wrapper {
            position: relative;
        }

        .dash-group select {
            appearance: none;
            background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>");
            background-repeat: no-repeat;
            background-position: right 16px center;
            background-size: 16px;
            padding-right: 40px;
            cursor: pointer;
        }

        /* Submit Button */
        .deploy-btn {
            width: 100%;
            background: linear-gradient(to right, #10b981, #14b8a6);
            color: #020617;
            border: none;
            padding: 16px;
            border-radius: 12px;
            font-size: 14px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            cursor: pointer;
            box-shadow: 0 10px 20px -5px rgba(16, 185, 129, 0.2);
            transition: all 0.2s ease;
            margin-top: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
        }

        .deploy-btn:hover {
            opacity: 0.95;
            box-shadow: 0 15px 25px -5px rgba(16, 185, 129, 0.3);
        }

        .deploy-btn:active {
            transform: scale(0.99);
        }

        .deploy-btn:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }

        /* Spinner Animation */
        .spinner {
            width: 18px;
            height: 18px;
            border: 3px solid #020617;
            border-top: 3px solid transparent;
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(styleElement);
};

// ==========================================
// 🔑 Dashboard Component
// ==========================================
const Dashboard = () => {
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');
    const [imageUrl, setImageUrl] = useState(''); 
    const [pdfUrl, setPdfUrl] = useState('');
    const [genre, setGenre] = useState('General');
    const [isUploading, setIsUploading] = useState(false);

    // පිටුව මුලින්ම ලෝඩ් වෙනකොට CSS ටික head එකට දානවා
    useEffect(() => {
        injectDashboardStyles();
    }, []);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.readAsDataURL(file); 
            reader.onload = (event) => {
                const img = new Image();
                img.src = event.target.result;
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const MAX_WIDTH = 400; 
                    const scaleSize = MAX_WIDTH / img.width;
                    canvas.width = MAX_WIDTH;
                    canvas.height = img.height * scaleSize;

                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

                    const compressedBase64 = canvas.toDataURL('image/jpeg', 0.6);
                    setImageUrl(compressedBase64); 
                };
            };
        }
    };

    const handleCreateBook = async (e) => {
        e.preventDefault();
        setIsUploading(true);

        const finalImageUrl = imageUrl || "https://placehold.co/400x600?text=No+Cover";

        try {
            await API.post('/books', { 
                title, 
                author, 
                price: Number(price), 
                description, 
                imageUrl: finalImageUrl, 
                pdfUrl,
                genre 
            });
            
            alert("✅ අලුත් පොත සාර්ථකව Store එකට එකතු කළා!");
            navigate('/home'); 
        } catch (err) {
            console.error("Error context:", err);
            alert("පොත ඇතුළත් කිරීමට නොහැකි විය: " + (err.response?.data?.message || "සර්වර් දෝෂයකි (500)."));
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="dash-body">
            <div className="dash-card">
                
                {/* Header Flex */}
                <div className="dash-header-flex">
                    <div>
                        <h1 className="dash-title">Admin Control Panel</h1>
                        <p className="dash-subtitle">Publish and update digital library inventory assets.</p>
                    </div>
                    <button onClick={() => navigate('/home')} className="back-store-btn">
                        ← Back to Store
                    </button>
                </div>
                
                {/* Form Content */}
                <form onSubmit={handleCreateBook} className="dash-form">
                    
                    {/* Book Title */}
                    <div className="dash-group">
                        <label>Book Title</label>
                        <input 
                            type="text" 
                            required 
                            value={title} 
                            onChange={e => setTitle(e.target.value)} 
                            placeholder="e.g. Node.js Architecture Mastery"
                        />
                    </div>

                    {/* Author and Price */}
                    <div className="dash-grid-2">
                        <div className="dash-group">
                            <label>Author Name</label>
                            <input 
                                type="text" 
                                required 
                                value={author} 
                                onChange={e => setAuthor(e.target.value)} 
                                placeholder="e.g. Malsha Wijesiri"
                            />
                        </div>
                        <div className="dash-group">
                            <label>Price (LKR)</label>
                            <input 
                                type="number" 
                                required 
                                value={price} 
                                onChange={e => setPrice(e.target.value)} 
                                placeholder="e.g. 1500"
                            />
                        </div>
                    </div>

                    {/* Description */}
                    <div className="dash-group">
                        <label>Book Description</label>
                        <textarea 
                            required 
                            rows="4" 
                            value={description} 
                            onChange={e => setDescription(e.target.value)} 
                            placeholder="Write a comprehensive overview of the book's contents and targets..."
                        ></textarea>
                    </div>

                    {/* Book Cover Image Upload Area */}
                    <div className="dash-group">
                        <label>Book Cover Image</label>
                        <div className="upload-row">
                            <input 
                                type="file" 
                                accept="image/*" 
                                required={!imageUrl} 
                                onChange={handleImageChange} 
                                className="file-input-custom"
                            />
                            
                            {/* Live Preview If Image Selected */}
                            {imageUrl ? (
                                <div className="preview-box">
                                    <img src={imageUrl} alt="Preview" className="preview-img" />
                                    <div>
                                        <p className="preview-status">Ready</p>
                                        <p className="preview-tag">Compressed</p>
                                    </div>
                                </div>
                            ) : (
                                <span style={{ fontSize: '12px', color: '#475569' }}>No file selected (Required)</span>
                            )}
                        </div>
                    </div>

                    {/* Cloud PDF Link Address */}
                    <div className="dash-group">
                        <label>Cloud PDF Link Address</label>
                        <input 
                            type="url" 
                            required 
                            value={pdfUrl} 
                            onChange={e => setPdfUrl(e.target.value)} 
                            placeholder="e.g. https://drive.google.com/file/d/..."
                        />
                    </div>

                    {/* Category Dropdown */}
                    <div className="dash-group">
                        <label>Category (Genre)</label>
                        <div className="select-wrapper">
                            <select value={genre} onChange={e => setGenre(e.target.value)}>
                                <option value="General">General</option>
                                <option value="Programming">Programming / Tech</option>
                                <option value="Novel">Novel / Fiction</option>
                                <option value="History">History</option>
                            </select>
                        </div>
                    </div>

                    {/* Submit Deploy Button */}
                    <button type="submit" disabled={isUploading} className="deploy-btn">
                        {isUploading ? (
                            <>
                                <div className="spinner"></div>
                                <span>Syncing to System Architecture...</span>
                            </>
                        ) : '➕ Deploy Book to Store Catalog'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Dashboard;