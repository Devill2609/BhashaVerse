"use client";
import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
    // Global States from previous vanilla app
    const [user, setUser] = useState(null); // null if not logged in
    const [theme, setTheme] = useState('light');
    const [currentView, setCurrentView] = useState('dashboard');
    const [chatHistory, setChatHistory] = useState([
        { role: "ai", text: "Namaskara! Ready for your Marathi practice today? Let's start with a simple greeting." }
    ]);
    const [lessons, setLessons] = useState([]); // populated on load

    // Persist theme to localStorage optionally (or simple effect)
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    // Handle Login and populate context
    const loginUser = (userData) => {
        setUser(userData);
        setCurrentView('dashboard');
    };

    const logoutUser = () => {
        setUser(null);
        setCurrentView('dashboard'); // the AuthCover handles showing itself when user is null
    };

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    return (
        <AppContext.Provider value={{
            user,
            setUser,
            loginUser,
            logoutUser,
            theme,
            toggleTheme,
            currentView,
            setCurrentView,
            chatHistory,
            setChatHistory,
            lessons,
            setLessons
        }}>
            {children}
        </AppContext.Provider>
    );
}

export function useAppContext() {
    return useContext(AppContext);
}
