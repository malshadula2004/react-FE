import React, { useState, useRef, useEffect } from 'react';
import API from '../services/api'; // Axios Instance එක

const AIChatStyles = () => (
    <style>{`
        .ai-chat-trigger {
            position: fixed;
            bottom: 24px;
            right: 24px;
            background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
            color: white;
            border: none;
            width: 56px;
            height: 56px;
            border-radius: 50%;
            font-size: 24px;
            cursor: pointer;
            box-shadow: 0 8px 24px rgba(79, 70, 229, 0.4);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 3000;
            transition: transform 0.2s;
        }
        .ai-chat-trigger:hover { transform: scale(1.05); }
        
        .ai-window {
            position: fixed;
            bottom: 96px;
            right: 24px;
            width: 350px;
            height: 450px;
            background: #ffffff;
            border-radius: 20px;
            box-shadow: 0 12px 40px rgba(0,0,0,0.15);
            border: 1px solid #e2e8f0;
            display: flex;
            flex-direction: column;
            overflow: hidden;
            z-index: 3000;
            font-family: 'Inter', sans-serif;
        }
        .ai-header {
            background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%);
            color: white;
            padding: 14px 16px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .ai-messages {
            flex: 1;
            padding: 16px;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 10px;
            background: #f8fafc;
        }
        .msg-bubble {
            max-width: 80%;
            padding: 10px 14px;
            border-radius: 14px;
            font-size: 13px;
            line-height: 1.4;
        }
        .msg-user {
            background: #4f46e5;
            color: white;
            align-self: flex-end;
            border-bottom-right-radius: 2px;
        }
        .msg-ai {
            background: #ffffff;
            color: #1e293b;
            align-self: flex-start;
            border-bottom-left-radius: 2px;
            border: 1px solid #e2e8f0;
        }
        .ai-footer {
            padding: 10px;
            border-top: 1px solid #e2e8f0;
            display: flex;
            gap: 8px;
            background: white;
        }
        .ai-input {
            flex: 1;
            padding: 10px 12px;
            border-radius: 10px;
            border: 1px solid #e2e8f0;
            font-size: 13px;
            outline: none;
        }
        .btn-ai-send {
            background: #4f46e5;
            color: white;
            border: none;
            padding: 0 14px;
            border-radius: 10px;
            font-size: 13px;
            cursor: pointer;
        }
    `}</style>
);

const AIChat = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([
        { sender: 'ai', text: 'Hi! Welcome to E-Book Sky. How can I assist you today? 📚' }
    ]);
    const [loading, setLoading] = useState(false);
    const msgEndRef = useRef(null);

    useEffect(() => {
        msgEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        const userMsg = { sender: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            const response = await API.post('/ai/chat', { message: input });
            if (response.data.success) {
                setMessages(prev => [...prev, { sender: 'ai', text: response.data.reply }]);
            }
        } catch (error) {
            setMessages(prev => [...prev, { sender: 'ai', text: 'Something went wrong. Please try again. 😥' }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <AIChatStyles />
            <button className="ai-chat-trigger" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? '✕' : '💬'}
            </button>

            {isOpen && (
                <div className="ai-window">
                    <div className="ai-header">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span>🤖</span>
                            <span style={{ fontWeight: 800, fontSize: '13px' }}>Sky Assistant</span>
                        </div>
                    </div>

                    <div className="ai-messages">
                        {messages.map((msg, index) => (
                            <div key={index} className={`msg-bubble ${msg.sender === 'user' ? 'msg-user' : 'msg-ai'}`}>
                                {msg.text}
                            </div>
                        ))}
                        {loading && <div className="msg-bubble msg-ai">Typing... 🧠</div>}
                        <div ref={msgEndRef} />
                    </div>

                    <form onSubmit={handleSend} className="ai-footer">
                        <input 
                            type="text" 
                            className="ai-input" 
                            placeholder="Ask me anything..." 
                            value={input}
                            onChange={e => setInput(e.target.value)}
                        />
                        <button type="submit" className="btn-ai-send">Send</button>
                    </form>
                </div>
            )}
        </>
    );
};

export default AIChat;