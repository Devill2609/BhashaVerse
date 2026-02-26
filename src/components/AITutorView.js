"use client";
import React, { useState, useEffect, useRef } from 'react';
import { useAppContext } from '@/context/AppContext';

export default function AITutorView() {
    const { user, chatHistory, setChatHistory } = useAppContext();
    const [chatInput, setChatInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const initialLang = user?.learningLanguage ? user.learningLanguage.charAt(0).toUpperCase() + user.learningLanguage.slice(1) : "Marathi";
    const [targetLang, setTargetLang] = useState(initialLang);

    // Lightweight markdown parser for bold and linebreaks
    const parseMarkdown = (text) => {
        if (!text) return { __html: '' };
        let parsed = text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/\n/g, '<br />');
        return { __html: parsed };
    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [chatHistory, isTyping]);

    const handleSend = async () => {
        if (!chatInput.trim() || isTyping) return;

        const userText = chatInput;
        setChatInput('');

        // Add user message to history
        const newHistory = [...chatHistory, { role: 'user', text: userText }];
        setChatHistory(newHistory);
        setIsTyping(true);

        try {
            const response = await fetch('/api/tutor', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    messages: newHistory,
                    language: targetLang,
                })
            });

            if (!response.ok) {
                throw new Error("Failed connecting to AI Tutor");
            }

            const data = await response.json();

            if (data.reply) {
                setChatHistory([
                    ...newHistory,
                    { role: 'ai', text: data.reply }
                ]);
            } else {
                throw new Error("Empty reply");
            }
        } catch (error) {
            console.error("AI Tutor Error:", error);
            setChatHistory([
                ...newHistory,
                { role: 'ai', text: "I'm having a little trouble connecting right now, let's try again in a moment." }
            ]);
        } finally {
            setIsTyping(false);
        }
    };

    const handleClear = () => {
        setChatHistory([{ role: 'ai', text: `Namaskara! Ready for your ${targetLang} practice today? Let's start with a simple greeting.` }]);
    };

    return (
        <section className="view active">
            <div className="chat-container card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div className="chat-header">
                    <div className="ai-avatar">
                        <i className="fa-solid fa-robot"></i>
                    </div>
                    <div className="ai-info">
                        <h3>Bhasha Verse AI Tutor</h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <p style={{ margin: 0 }}>Practicing</p>
                            <select
                                className="language-select"
                                value={targetLang}
                                onChange={(e) => {
                                    const newLang = e.target.value;
                                    setTargetLang(newLang);
                                    setChatHistory([{ role: 'ai', text: `Namaskara! Ready for your ${newLang} practice today? Let's start with a simple greeting.` }]);
                                }}
                                style={{ padding: '0.2rem 0.6rem', fontSize: '0.9rem', minWidth: 'auto', borderRadius: '8px' }}
                            >
                                <option value="Hindi">Hindi</option>
                                <option value="Marathi">Marathi</option>
                                <option value="Telugu">Telugu</option>
                                <option value="Tamil">Tamil</option>
                                <option value="Gujarati">Gujarati</option>
                                <option value="Kannada">Kannada</option>
                                <option value="Malayalam">Malayalam</option>
                                <option value="Punjabi">Punjabi</option>
                                <option value="Bengali">Bengali</option>
                                <option value="Urdu">Urdu</option>
                                <option value="Haryanvi">Haryanvi</option>
                                <option value="Rajasthani">Rajasthani</option>
                            </select>
                        </div>
                    </div>
                    <div className="chat-actions">
                        <button className="icon-btn" title="Clear Chat" onClick={handleClear}>
                            <i className="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                </div>

                <div className="chat-messages" style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {chatHistory.map((msg, idx) => (
                        <div key={idx} className={`message msg ${msg.role}`}>
                            <div className="message-content" dangerouslySetInnerHTML={parseMarkdown(msg.text)}></div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="message msg ai">
                            <div className="message-content" style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
                                <div className="typing-dot" style={{ width: '8px', height: '8px', background: 'currentColor', borderRadius: '50%', animation: 'bounce 1.4s infinite ease-in-out both' }}></div>
                                <div className="typing-dot" style={{ width: '8px', height: '8px', background: 'currentColor', borderRadius: '50%', animation: 'bounce 1.4s infinite ease-in-out both', animationDelay: '0.2s' }}></div>
                                <div className="typing-dot" style={{ width: '8px', height: '8px', background: 'currentColor', borderRadius: '50%', animation: 'bounce 1.4s infinite ease-in-out both', animationDelay: '0.4s' }}></div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="chat-input-area" style={{ borderTop: '1px solid var(--border)', padding: '1rem 1.5rem', background: 'var(--bg-main)', borderBottomLeftRadius: '20px', borderBottomRightRadius: '20px' }}>
                    <button className="voice-btn" title="Voice input coming soon">
                        <i className="fa-solid fa-microphone"></i>
                    </button>
                    <input
                        type="text"
                        placeholder="Type your message..."
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        disabled={isTyping}
                        style={{ opacity: isTyping ? 0.7 : 1 }}
                    />
                    <button className="send-btn" onClick={handleSend} disabled={isTyping}>
                        {isTyping ? <i className="fa-solid fa-spinner fa-spin"></i> : <i className="fa-solid fa-paper-plane"></i>}
                    </button>
                </div>
            </div>
        </section>
    );
}
