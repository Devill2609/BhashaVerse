"use client";
import React, { useState } from 'react';
import { useAppContext } from '@/context/AppContext';

export default function AuthCover() {
    const { user, loginUser } = useAppContext();
    const [isLoginView, setIsLoginView] = useState(true);

    // Form States
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // If user is logged in, this cover hides itself
    if (user) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        setIsLoading(true);

        try {
            if (isLoginView) {
                // Login Flow
                const res = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                });

                const data = await res.json();
                if (!res.ok) throw new Error(data.error || 'Login failed');

                loginUser(data.user);
            } else {
                // Signup Flow
                const res = await fetch('/api/auth/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, password })
                });

                const data = await res.json();
                if (!res.ok) throw new Error(data.error || 'Signup failed');

                // After successful signup, switch to login view
                setIsLoginView(true);
                setErrorMsg('Account created! Please log in.');
                setPassword('');
            }
        } catch (err) {
            setErrorMsg(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section className="auth-section active" style={{ zIndex: 1000, position: 'fixed', top: 0, left: 0, width: '100%', height: '100%' }}>
            <div className="auth-card card">
                <div className="auth-header">
                    <i className="fa-solid fa-om logo-icon" style={{ fontSize: '3rem', marginBottom: '1rem' }}></i>
                    <h2>Welcome to Bhasha<span>Verse</span></h2>
                    <p>{isLoginView ? 'Login to continue your language journey' : 'Create an account to track your progress'}</p>
                </div>

                {errorMsg && (
                    <div style={{ padding: '0.8rem', marginBottom: '1rem', borderRadius: '8px', backgroundColor: errorMsg.includes('created') ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)', color: errorMsg.includes('created') ? '#22c55e' : '#ef4444', textAlign: 'center', fontSize: '0.9rem' }}>
                        {errorMsg}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="auth-form active">
                    {!isLoginView && (
                        <div className="form-group">
                            <label>Full Name</label>
                            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your full name" />
                        </div>
                    )}

                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder={isLoginView ? "Enter your password" : "Create a password"} />
                    </div>

                    <button type="submit" className="btn btn-primary w-100 mt-4" disabled={isLoading}>
                        {isLoading ? <i className="fa-solid fa-spinner fa-spin"></i> : (isLoginView ? 'Login' : 'Sign Up')}
                    </button>

                    <div className="auth-divider">
                        <span>OR</span>
                    </div>

                    <button type="button" className="btn btn-google w-100" onClick={() => alert('Google OAuth requires real keys here. Use email/password MVP for now.')}>
                        <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google Logo" style={{ width: '20px', height: '20px', marginRight: '10px' }} />
                        Continue with Google
                    </button>

                    <div className="auth-switch mt-3">
                        {isLoginView ? "Don't have an account? " : "Already have an account? "}
                        <span style={{ cursor: 'pointer', color: 'var(--primary)', fontWeight: 'bold' }} onClick={() => { setIsLoginView(!isLoginView); setErrorMsg(''); }}>
                            {isLoginView ? 'Sign up' : 'Login'}
                        </span>
                    </div>
                </form>
            </div>
        </section>
    );
}
