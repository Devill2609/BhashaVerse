"use client";
import React from 'react';
import { useAppContext } from '@/context/AppContext';

export default function DashboardView() {
    const { user } = useAppContext();

    // Parse achievements if it's a JSON string, otherwise use an empty array.
    let achievements = [];
    try {
        if (user && user.recentAchievements) {
            achievements = typeof user.recentAchievements === 'string'
                ? JSON.parse(user.recentAchievements)
                : user.recentAchievements;
        }
    } catch (e) { achievements = []; }

    return (
        <section className="view active">
            <div className="welcome-banner">
                <div className="banner-content">
                    <h1>Namaste, <span>{user ? user.name.split(' ')[0] : 'Guest'}</span>!</h1>
                    <p>Ready to continue your language journey? You're doing great!</p>
                    <button className="btn btn-primary mt-3">Resume Lesson</button>
                </div>
                <div className="banner-image">
                    <i className="fa-solid fa-book-open-reader banner-icon"></i>
                </div>
            </div>

            <div className="stats-grid mt-4">
                <div className="stat-card">
                    <div className="stat-icon"><i className="fa-solid fa-star"></i></div>
                    <div className="stat-details">
                        <h3>Total XP</h3>
                        <p>{user ? user.xp : 0}</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon"><i className="fa-solid fa-a"></i></div>
                    <div className="stat-details">
                        <h3>Words Learned</h3>
                        <p>{user ? user.wordsLearned : 0}</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon"><i className="fa-solid fa-bullseye"></i></div>
                    <div className="stat-details">
                        <h3>Accuracy</h3>
                        <p>{user ? user.accuracy : 0}%</p>
                    </div>
                </div>
            </div>

            <div className="dashboard-grid mt-4">
                <div className="card achievements-card">
                    <h2>Recent Achievements</h2>
                    <div className="achievements-list">
                        {achievements.length > 0 ? (
                            achievements.map((ach, idx) => (
                                <div key={idx} className="achievement-item">
                                    <span className="achievement-icon">{ach.icon || '🏆'}</span>
                                    <span>{ach.title}</span>
                                </div>
                            ))
                        ) : (
                            <p style={{ color: 'var(--text-secondary)' }}>Complete lessons to earn achievements!</p>
                        )}
                    </div>
                </div>

                <div className="card progress-card">
                    <h2>Weekly Progress</h2>
                    <div className="chart-container">
                        <div className="bar-chart">
                            <div className="bar-wrapper"><div className="bar" style={{ height: '40%' }}></div><span>M</span></div>
                            <div className="bar-wrapper"><div className="bar" style={{ height: '70%' }}></div><span>T</span></div>
                            <div className="bar-wrapper"><div className="bar" style={{ height: '90%', background: 'var(--primary)' }}></div><span>W</span></div>
                            <div className="bar-wrapper"><div className="bar" style={{ height: '30%' }}></div><span>T</span></div>
                            <div className="bar-wrapper"><div className="bar" style={{ height: '0%' }}></div><span>F</span></div>
                            <div className="bar-wrapper"><div className="bar" style={{ height: '0%' }}></div><span>S</span></div>
                            <div className="bar-wrapper"><div className="bar" style={{ height: '0%' }}></div><span>S</span></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
