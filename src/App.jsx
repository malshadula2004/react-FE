import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// ඔයාගේ ෆයිල් එකේ නමට හරියටම ගැලපෙන import එක 👇
import { Login, Register } from './pages/Login.jsx & Register.jsx'; 
import Home from './pages/Home';
import Cart from './pages/Cart';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AIChat from './components/AIChat'; // 👈 1. AI Chat Component එක Import කළා

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        
        <main className="flex-grow">
          <Routes>
            {/* 1. ඇප් එකට open වෙනකොටම කෙලින්ම Login පේජ් එකට රීඩිරෙක්ට් කරනවා */}
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Auth Routes (Navbar/Footer/AI Chat පෙනෙන්නේ නැත) */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes (ලොග් වුණාට පස්සේ විතරක් පෙනෙන පිටු + Navbar, Footer සහ AI Chat එක ඇතුලත් කර ඇත) */}
            <Route path="/home" element={
              <ProtectedRoute>
                <Navbar />
                <Home />
                <AIChat /> {/* 🔮 2. Home පිටුවට AI Chatbot එක එකතු කළා */}
                <Footer />
              </ProtectedRoute>
            } />
            
            <Route path="/cart" element={
              <ProtectedRoute>
                <Navbar />
                <Cart />
                <AIChat /> {/* 🔮 3. Cart පිටුවටත් AI Chatbot එක එකතු කළა */}
                <Footer />
              </ProtectedRoute>
            } />
            
            {/* Admin Dashboard (Navbar, Footer සහ AI Chat එක මෙතනිනුත් ඉවත් කලා) */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <ProtectedRoute adminOnly={true}> {/* Admin නම් විතරක් */}
                  <Dashboard />
                </ProtectedRoute>
              </ProtectedRoute>
            } />
          </Routes>
        </main>

      </div>
    </Router>
  );
}

export default App;