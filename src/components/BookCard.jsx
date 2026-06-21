import React from 'react';
import { useCart } from '../context/CartContext'; // 👈 අපේ Cart Context එක සම්බන්ධ කිරීම

const BookCard = ({ book }) => {
    const { addToCart } = useCart(); // 👈 Context එකෙන් addToCart function එක ලබා ගැනීම

    const handleAddToCart = (e) => {
        e.stopPropagation();
        addToCart(book); // 👈 සැබෑ ලෙසම කරත්තයට දත්ත එකතු කිරීම සිදු වේ
        alert(`🛒 "${book.title}" added to cart!`);
    };

    const handleBuyNow = (e) => {
        e.stopPropagation();
        alert(`💳 Proceeding to buy ${book.title}!`);
    };

    return (
        <div className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden hover:shadow-xl transition duration-300 flex flex-col justify-between h-full p-4">
            
            {/* 📸 Cover Image Area */}
            <div className="w-full h-64 bg-slate-50 rounded-xl overflow-hidden flex items-center justify-center mb-4 relative">
                {book.imageUrl ? (
                    <img 
                        src={book.imageUrl} 
                        alt={book.title} 
                        className="w-full h-full object-cover transition duration-500 hover:scale-105"
                    />
                ) : (
                    <div className="text-xs text-slate-400">No Cover Available</div>
                )}
                {/* Category Tag */}
                <span className="absolute top-2 right-2 bg-slate-900/80 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded-md">
                    {book.genre || 'General'}
                </span>
            </div>

            {/* 📝 Book Details */}
            <div className="flex-grow flex flex-col justify-between mb-4">
                <div>
                    <h3 className="font-bold text-slate-800 text-base line-clamp-2 title-hover mb-1" title={book.title}>
                        {book.title}
                    </h3>
                    <p className="text-xs text-slate-400 mb-2">By {book.author || 'Unknown Author'}</p>
                </div>
                
                <div className="mt-2">
                    <span className="text-xs text-slate-400 block font-medium">Price</span>
                    <span className="text-xl font-black text-indigo-600">LKR {book.price?.toLocaleString()}</span>
                </div>
            </div>

            {/* 🛒 Buy Now සහ Add to Cart බටන් දෙක */}
            <div className="space-y-2 mt-auto">
                <button 
                    onClick={handleBuyNow}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-4 rounded-xl text-sm transition shadow-sm active:scale-95"
                >
                    ⚡ Buy Now
                </button>
                <button 
                    onClick={handleAddToCart}
                    className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 px-4 rounded-xl text-sm transition active:scale-95"
                >
                    🛒 Add to Cart
                </button>
            </div>

        </div>
    );
};

export default BookCard;