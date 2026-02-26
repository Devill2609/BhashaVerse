"use client";
import React from 'react';
import { useAppContext } from '@/context/AppContext';

export default function Sidebar({ isOpen, onClose }) {
    const { currentView, setCurrentView } = useAppContext();

    const handleNav = (view) => {
        setCurrentView(view);
        if (window.innerWidth <= 768 && onClose) {
            onClose(); // close sidebar on mobile after navigating
        }
    };

    const navItems = [
        { id: 'dashboard', icon: 'fa-house', label: 'Dashboard' },
        { id: 'languages', icon: 'fa-map-location-dot', label: 'Languages' },
        { id: 'learning', icon: 'fa-graduation-cap', label: 'Learning Path' },
        { id: 'ai-tutor', icon: 'fa-brain', label: 'AI Tutor' },
        { id: 'translator', icon: 'fa-language', label: 'Translator' },
    ];

    return (
        <aside className={`sidebar ${isOpen ? 'active' : ''}`}>
            <div className="sidebar-header">
                <div className="logo">
                    <i className="fa-solid fa-om logo-icon"></i>
                    <h2>Bhasha<span>Verse</span></h2>
                </div>
                <button className="mobile-close-btn" onClick={onClose}>
                    <i className="fa-solid fa-xmark"></i>
                </button>
            </div>

            <nav className="nav-menu">
                {navItems.map(item => (
                    <a
                        key={item.id}
                        href={`#${item.id}`}
                        className={`nav-item ${currentView === item.id ? 'active' : ''}`}
                        onClick={(e) => { e.preventDefault(); handleNav(item.id); }}
                    >
                        <i className={`fa-solid ${item.icon}`}></i>
                        <span>{item.label}</span>
                    </a>
                ))}
            </nav>

            <div className="nav-footer">
                <a href="#" className="nav-item" onClick={(e) => e.preventDefault()}>
                    <i className="fa-solid fa-gear"></i>
                    <span>Settings</span>
                </a>
            </div>
        </aside>
    );
}
