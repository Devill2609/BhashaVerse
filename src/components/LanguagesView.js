"use client";
import React from 'react';
import { mockData } from '@/lib/data';

export default function LanguagesView() {
    return (
        <section className="view active">
            <div className="page-header">
                <h2>Explore Indian Languages</h2>
                <p>Select a state to discover native languages and regional dialects.</p>
            </div>

            <div className="states-grid mt-4">
                {mockData.states.map(state => (
                    <div key={state.id} className="state-card card">
                        <h3 className="state-name">{state.name}</h3>
                        <span className="state-region badge">{state.region}</span>
                        <div className="languages-list mt-3">
                            {state.languages.map(lang => (
                                <div key={lang.id} className="language-item" style={{ marginBottom: '10px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <strong>{lang.name}</strong>
                                        <span className={`difficulty-badge ${lang.difficulty.toLowerCase()}`}>
                                            {lang.difficulty}
                                        </span>
                                    </div>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                                        <i className="fa-solid fa-users"></i> {lang.speakers} speakers &bull; {lang.dialect}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="btn btn-outline-primary w-100 mt-3" style={{ fontSize: '0.9rem' }}>
                            Start Learning
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
}
