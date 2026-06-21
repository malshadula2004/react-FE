import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { CartProvider } from './context/CartContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx'; // 👈 ඔයාගේ AuthContext එක මෙතනින් Import කරගන්න (ෆෝල්ඩර් පථය නිවැරදිව දෙන්න)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider> {/* 👈 1. මුලින්ම AuthProvider එක දාන්න */}
      <CartProvider> {/* 👈 2. ඊට පස්සේ CartProvider එක දාන්න */}
        <App />
      </CartProvider>
    </AuthProvider>
  </React.StrictMode>,
);