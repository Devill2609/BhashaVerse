"use client";
import React, { useState } from 'react';
import { useAppContext } from '@/context/AppContext';

export default function TopHeader({ toggleSidebar }) {
    const { user, logoutUser, theme, toggleTheme } = useAppContext();
    const [profileOpen, setProfileOpen] = useState(false);

    return (
        <header className="top-header">
            <div className="header-left">
                <button className="mobile-menu-btn" onClick={toggleSidebar}>
                    <i className="fa-solid fa-bars"></i>
                </button>
                <div className="search-bar">
                    <i className="fa-solid fa-magnifying-glass"></i>
                    <input type="text" placeholder="Search languages, lessons..." />
                </div>
            </div>

            <div className="header-right">
                <button className="icon-btn" title="Toggle Theme" onClick={toggleTheme}>
                    {theme === 'light' ? <i className="fa-solid fa-moon"></i> : <i className="fa-solid fa-sun"></i>}
                </button>

                <div className="streak-badge" title="Daily Streak">
                    <i className={`fa-solid fa-fire ${user && user.streak > 0 ? 'has-streak' : ''}`}></i>
                    <span>{user ? user.streak : 0}</span>
                </div>

                <div className="user-profile" style={{ cursor: 'pointer', position: 'relative' }} onClick={() => setProfileOpen(!profileOpen)}>
                    {user && user.avatar ? (
                        <img src={user.avatar} alt="Profile" style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
                    ) : (
                        <div className="avatar-placeholder"><i className="fa-solid fa-user"></i></div>
                    )}

                    {profileOpen && (
                        <div style={{ position: 'absolute', top: '50px', right: '0', background: 'var(--bg-card)', padding: '10px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', zIndex: 50, minWidth: '150px' }}>
                            <div style={{ paddingBottom: '8px', borderBottom: '1px solid var(--border-color)', marginBottom: '8px', fontWeight: 'bold' }}>
                                {user ? user.name : 'Guest'}
                            </div>
                            <button
                                onClick={logoutUser}
                                style={{ width: '100%', padding: '8px', textAlign: 'left', background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', borderRadius: '4px' }}
                                onMouseOver={(e) => e.target.style.background = 'rgba(239,68,68,0.1)'}
                                onMouseOut={(e) => e.target.style.background = 'transparent'}
                            >
                                <i className="fa-solid fa-right-from-bracket" style={{ marginRight: '8px' }}></i> Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
