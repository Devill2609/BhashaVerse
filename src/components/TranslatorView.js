"use client";
import React, { useState } from 'react';
import { useAppContext } from '@/context/AppContext';

export default function TranslatorView() {
    const { user, setUser } = useAppContext();
    const [sourceText, setSourceText] = useState('');
    const [targetText, setTargetText] = useState('');
    const [pronunciation, setPronunciation] = useState('');
    const [sourceLang, setSourceLang] = useState('en'); // "en" is english in google-translate-api
    const [targetLang, setTargetLang] = useState('hi'); // "hi" is hindi
    const [isTranslating, setIsTranslating] = useState(false);
    const [copySuccess, setCopySuccess] = useState(false);

    const handleTranslate = async () => {
        if (!sourceText.trim()) {
            setTargetText('');
            setPronunciation('');
            return;
        }

        setIsTranslating(true);
        setTargetText('Translating...');
        setPronunciation('');

        try {
            const res = await fetch('/api/translate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: sourceText, to: targetLang })
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.error || 'Translation failed');

            setTargetText(data.translatedText);
            setPronunciation(data.pronunciation || '');

            // Award XP for usage if logged in
            if (user) setUser({ ...user, xp: user.xp + 5 });
        } catch (err) {
            console.error(err);
            setTargetText(`[Error]: ${err.message}`);
        } finally {
            setIsTranslating(false);
        }
    };

    const handleKeyDown = (e) => {
        // Trigger translation on Enter (allow multiline with Shift+Enter if needed)
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleTranslate();
        }
    };

    const handleSwap = () => {
        const tempLang = sourceLang;
        setSourceLang(targetLang);
        setTargetLang(tempLang);

        const tempText = sourceText;
        setSourceText(targetText);
        setTargetText(tempText);
        setPronunciation('');
    };

    const handleCopy = () => {
        if (targetText && targetText !== 'Translating...') {
            navigator.clipboard.writeText(targetText);
            setCopySuccess(true);
            setTimeout(() => setCopySuccess(false), 2000);
        }
    };

    return (
        <section className="view active">
            <div className="page-header translator-header">
                <h2><i className="fa-solid fa-language" style={{ color: 'var(--primary)', marginRight: '10px' }}></i>Regional Translator</h2>
                <p>Translate text instantly. Press <strong>Enter</strong> to translate.</p>
            </div>

            <div className="translator-container mt-4" style={{ alignItems: 'center' }}>
                <div className="translator-panel source-panel card" style={{ padding: '2rem' }}>
                    <div className="panel-header" style={{ marginBottom: '1.5rem', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                        <label><i className="fa-solid fa-microphone-lines"></i> Input</label>
                        <select className="language-select" value={sourceLang} onChange={(e) => setSourceLang(e.target.value)}>
                            <option value="en">English</option>
                            <option value="hi">Hindi</option>
                            <option value="mr">Marathi</option>
                            <option value="te">Telugu</option>
                            <option value="ta">Tamil</option>
                            <option value="gu">Gujarati</option>
                            <option value="bn">Bengali</option>
                            <option value="pa">Punjabi</option>
                            <option value="ur">Urdu</option>
                            <option value="or">Odia</option>
                            <option value="as">Assamese</option>
                        </select>
                    </div>
                    <textarea
                        className="translation-textarea"
                        placeholder="Type your text here...&#10;(Press Enter to translate)"
                        spellCheck="false"
                        value={sourceText}
                        onChange={(e) => setSourceText(e.target.value)}
                        onKeyDown={handleKeyDown}
                        style={{ minHeight: '150px' }}
                    ></textarea>
                </div>

                <div className="translator-action-middle">
                    <button
                        className="btn btn-primary translate-btn-round action-bounce"
                        title="Translate"
                        onClick={handleTranslate}
                        disabled={isTranslating}
                    >
                        {isTranslating ? <i className="fa-solid fa-spinner fa-spin"></i> : <i className="fa-solid fa-right-left"></i>}
                    </button>
                    <button className="icon-btn swap-btn mt-3 action-bounce" onClick={handleSwap} title="Swap Languages">
                        <i className="fa-solid fa-arrows-up-down"></i>
                    </button>
                </div>

                <div className="translator-panel target-panel card" style={{ padding: '2rem' }}>
                    <div className="panel-header" style={{ marginBottom: '1.5rem', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                        <label><i className="fa-solid fa-volume-high"></i> Output</label>
                        <select className="language-select" value={targetLang} onChange={(e) => setTargetLang(e.target.value)}>
                            <option value="hi">Hindi</option>
                            <option value="mr">Marathi</option>
                            <option value="te">Telugu</option>
                            <option value="ta">Tamil</option>
                            <option value="gu">Gujarati</option>
                            <option value="kn">Kannada</option>
                            <option value="ml">Malayalam</option>
                            <option value="pa">Punjabi</option>
                            <option value="bn">Bengali</option>
                            <option value="ur">Urdu</option>
                            <option value="as">Assamese</option>
                            <option value="or">Odia</option>
                            <option value="sa">Sanskrit</option>
                            <option value="en">English</option>
                        </select>
                    </div>
                    <textarea
                        className="translation-textarea target-output"
                        placeholder="Translation will appear here..."
                        readOnly
                        value={targetText}
                        style={{ minHeight: '80px' }}
                    ></textarea>

                    {pronunciation && (
                        <div className="pronunciation-box mt-3 fade-in">
                            <i className="fa-solid fa-quote-left"></i>
                            <span className="pronunciation-text">{pronunciation}</span>
                        </div>
                    )}

                    <div className="translator-footer">
                        <button className="icon-btn action-bounce" title="Copy Translation" onClick={handleCopy} style={{ background: 'var(--bg-main)', border: '1px solid var(--border)' }}>
                            {copySuccess ? <i className="fa-solid fa-check" style={{ color: 'var(--primary)' }}></i> : <i className="fa-regular fa-copy"></i>}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
