import React, { useState, useRef, useEffect } from 'react';
import './ChatInterface.css';

function ChatInterface({ chatHistory, onQuery, loading }) {
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [chatHistory]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim() && !loading) {
            onQuery(input.trim());
            setInput('');
        }
    };

    const suggestedQueries = [
        'Show monthly sales revenue by region',
        'Total profit by product',
        'Sales trend over time',
        'Revenue by region'
    ];

    const handleSuggestion = (query) => {
        setInput(query);
    };

    return (
        <div className="chat-interface">
            <div className="chat-header">
                <h2>💬 Query Assistant</h2>
            </div>

            <div className="messages-container">
                {chatHistory.length === 0 ? (
                    <div className="welcome-section">
                        <div className="welcome-icon">🤖</div>
                        <h3>Welcome to InsightAI</h3>
                        <p>Ask me anything about your sales data!</p>
                        <div className="suggested-queries">
                            <p className="suggested-title">Suggested queries:</p>
                            {suggestedQueries.map((query, idx) => (
                                <button
                                    key={idx}
                                    className="suggestion-btn"
                                    onClick={() => handleSuggestion(query)}
                                >
                                    {query}
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    chatHistory.map((msg, idx) => (
                        <div key={idx} className={`message ${msg.type}`}>
                            <div className="message-badge">
                                {msg.type === 'user' ? '👤' : msg.type === 'error' ? '⚠️' : '🤖'}
                            </div>
                            <div className="message-content">
                                <p>{msg.message}</p>
                                {msg.sql && (
                                    <details className="sql-details">
                                        <summary>View SQL Query</summary>
                                        <code>{msg.sql}</code>
                                    </details>
                                )}
                            </div>
                        </div>
                    ))
                )}
                {loading && (
                    <div className="message assistant">
                        <div className="message-badge">🤖</div>
                        <div className="message-content">
                            <div className="typing-indicator">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSubmit} className="input-form">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask me a question... e.g., Show Q1 revenue by product"
                    disabled={loading}
                    className="chat-input"
                />
                <button type="submit" disabled={loading} className="send-btn">
                    {loading ? '⏳' : '📤'}
                </button>
            </form>
        </div>
    );
}

export default ChatInterface;
