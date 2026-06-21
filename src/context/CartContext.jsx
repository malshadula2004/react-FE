import React, { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    // ➕ පොතක් Cart එකට එකතු කිරීම
    const addToCart = (book) => {
        setCartItems((prevItems) => {
            const isExist = prevItems.find(item => item._id === book._id);
            if (isExist) {
                // දැනටමත් තිබේ නම් Count එක 1කින් වැඩි කරයි
                return prevItems.map(item => 
                    item._id === book._id ? { ...item, count: item.count + 1 } : item
                );
            }
            // අලුත් පොතක් නම් count එක 1ක් ලෙස එකතු කරයි
            return [...prevItems, { ...book, count: 1 }];
        });
    };

    // 🔄 පොත් ගණන (Count) වෙනස් කිරීම (වැඩි/අඩු කිරීම)
    const updateCount = (bookId, amount) => {
        setCartItems((prevItems) => 
            prevItems.map(item => {
                if (item._id === bookId) {
                    const newCount = item.count + amount;
                    return newCount > 0 ? { ...item, count: newCount } : item;
                }
                return item;
            })
        );
    };

    // ❌ පොතක් කරත්තයෙන් ඉවත් කිරීම
    const removeFromCart = (bookId) => {
        setCartItems((prevItems) => prevItems.filter(item => item._id !== bookId));
    };

    // 🧹 මුළු Cart එකම හිස් කිරීම
    const clearCart = () => setCartItems([]);

    return (
        <CartContext.Provider value={{ cartItems, addToCart, updateCount, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);