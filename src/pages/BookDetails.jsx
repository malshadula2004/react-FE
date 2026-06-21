import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import API from '../services/api';

const BookDetails = () => {
    const { id } = useParams(); // URL එකෙන් Book ID එක ගන්නවා
    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchBookDetails = async () => {
            try {
                // සටහන: Backend එකේ Route එක /api/books/:id නම් මෙතන 'books' ම විය යුතුය
                const res = await API.get(`/books/${id}`);
                setBook(res.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching book details:", err);
                setError("පොතේ විස්තර ලෝඩ් කිරීමට නොහැකි විය!");
                setLoading(false);
            }
        };

        fetchBookDetails();
    }, [id]);

    if (loading) {
        return <div className="text-center py-20 font-bold text-slate-600">පොතේ විස්තර ලෝඩ් වෙමින් පවතී...</div>;
    }

    if (error || !book) {
        return <div className="text-center py-20 text-red-500 font-bold">{error || "පොත සොයාගත නොහැකි විය!"}</div>;
    }

    return (
        <div className="max-w-4xl mx-auto px-6 py-10">
            <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden flex flex-col md:flex-row gap-8 p-8">
                
                {/* Book Image */}
                <div className="w-full md:w-1/3 bg-slate-50 rounded-2xl flex items-center justify-center p-4">
                    <img 
                        src={book.imageUrl || 'https://via.placeholder.com/200x300?text=No+Image'} 
                        alt={book.title} 
                        className="w-full max-h-[350px] object-contain rounded-xl shadow-md"
                    />
                </div>

                {/* Book Info */}
                <div className="w-full md:w-2/3 flex flex-col justify-between">
                    <div>
                        <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                            {book.genre || 'E-Book'}
                        </span>
                        <h1 className="text-3xl font-black text-slate-800 mt-2 mb-1">{book.title}</h1>
                        <p className="text-slate-500 font-medium mb-4">By {book.author}</p>
                        
                        <div className="text-2xl font-black text-indigo-600 mb-6">
                            LKR {book.price}
                        </div>
                        
                        <h3 className="text-sm font-bold text-slate-700 mb-2">Description</h3>
                        <p className="text-slate-600 text-sm leading-relaxed mb-6">
                            {book.description || 'මෙම පොත සඳහා හැඳින්වීමක් ඇතුළත් කර නොමැත.'}
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition shadow-md text-center">
                            🛒 Add to Cart
                        </button>
                        <button className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 px-6 rounded-xl transition text-center">
                            📖 Read Preview
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default BookDetails;