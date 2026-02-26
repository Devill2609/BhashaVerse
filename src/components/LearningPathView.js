"use client";
import React, { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useAppContext } from '@/context/AppContext';
import { mockData } from '@/lib/data';

export default function LearningPathView() {
    const { user, setUser } = useAppContext();

    // Manage active language selection
    const initialLang = user?.learningLanguage || "marathi";
    const [activeLang, setActiveLang] = useState(initialLang);
    const learningLangTitle = activeLang.charAt(0).toUpperCase() + activeLang.slice(1);

    // Get the holistic nested structured curriculum for the active language
    const [curriculum, setCurriculum] = useState(mockData.lessons[activeLang] || mockData.lessons.marathi);
    const [activeLesson, setActiveLesson] = useState(null);
    const [activeLevelId, setActiveLevelId] = useState("beginner"); // beginner, intermediate, advanced
    const [isReadingContent, setIsReadingContent] = useState(false);

    // Flatten all lessons across all levels and modules to determine chronological order and locking mechanics
    const flattenedCurriculum = useMemo(() => {
        const flat = [];
        ["beginner", "intermediate", "advanced"].forEach(levelId => {
            const levelData = curriculum[levelId];
            if (levelData && levelData.modules) {
                levelData.modules.forEach(mod => {
                    mod.lessons.forEach(lesson => {
                        flat.push({ ...lesson, levelId, moduleId: mod.id });
                    });
                });
            }
        });
        return flat;
    }, [curriculum]);

    const handleLessonAction = (lesson, idx, isLocked) => {
        if (isLocked) return;

        // Find the enriched lesson to attach levelId and moduleId for the deep state update
        const enrichedLesson = flattenedCurriculum.find(l => l.id === lesson.id);
        const globalIdx = flattenedCurriculum.findIndex(l => l.id === lesson.id);

        setActiveLesson({ ...enrichedLesson, globalIndex: globalIdx });
    };

    const completeLesson = () => {
        if (!activeLesson) return;

        // Perform deep copy of curriculum to update state
        const updatedCurriculum = JSON.parse(JSON.stringify(curriculum));

        let targetLessonRef = null;
        let isNewCompletion = false;

        // Find and update the lesson in the deep tree
        updatedCurriculum[activeLesson.levelId].modules.forEach(mod => {
            if (mod.id === activeLesson.moduleId) {
                const lessonMatch = mod.lessons.find(l => l.id === activeLesson.id);
                if (lessonMatch) {
                    isNewCompletion = !lessonMatch.completed;
                    lessonMatch.completed = true;
                }
            }
        });

        setCurriculum(updatedCurriculum);

        // Update global user state (add XP)
        if (user && isNewCompletion) {
            setUser({
                ...user,
                xp: user.xp + activeLesson.xp,
                lessonsCompleted: user.lessonsCompleted + 1
            });
        }

        setActiveLesson(null); // Close modal
    };

    const handleLanguageChange = (e) => {
        const newLang = e.target.value;
        setActiveLang(newLang);
        setCurriculum(mockData.lessons[newLang] || mockData.lessons.marathi);
        setActiveLevelId("beginner"); // Reset to beginner on lang switch
    };

    const levels = ["beginner", "intermediate", "advanced"];
    const activeLevelData = curriculum[activeLevelId];

    return (
        <section className="view active">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h2>Learning Path: <span>{learningLangTitle}</span></h2>
                    <p style={{ margin: '4px 0 0 0', opacity: 0.8 }}>Structured journey from foundation to fluency.</p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'var(--surface-light)', padding: '0.6rem 1rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                    <div className="xp-badge" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#f59e0b', fontWeight: 600, borderRight: '1px solid var(--border-color)', paddingRight: '12px' }}>
                        <i className="fa-solid fa-bolt"></i>
                        <span>{user?.xp || 0} Total XP</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <p style={{ margin: 0, fontWeight: 500, fontSize: '0.9rem' }}>Language:</p>
                        <select
                            className="language-select"
                            value={activeLang}
                            onChange={handleLanguageChange}
                            style={{ padding: '0.3rem 0.6rem', fontSize: '0.95rem', borderRadius: '6px', cursor: 'pointer', border: '1px solid var(--border-color)', background: 'var(--bg-main)', color: 'var(--text-main)' }}
                        >
                            <option value="hindi">Hindi</option>
                            <option value="marathi">Marathi</option>
                            <option value="telugu">Telugu</option>
                            <option value="tamil">Tamil</option>
                            <option value="gujarati">Gujarati</option>
                            <option value="kannada">Kannada</option>
                            <option value="malayalam">Malayalam</option>
                            <option value="punjabi">Punjabi</option>
                            <option value="bengali">Bengali</option>
                            <option value="urdu">Urdu</option>
                            <option value="haryanvi">Haryanvi</option>
                            <option value="rajasthani">Rajasthani</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Level Navigation Tabs */}
            <div className="level-tabs" style={{ display: 'flex', gap: '1rem', marginTop: '2rem', borderBottom: '2px solid var(--border-color)', paddingBottom: '0.5rem', overflowX: 'auto' }}>
                {levels.map(lvl => (
                    <button
                        key={lvl}
                        onClick={() => setActiveLevelId(lvl)}
                        style={{
                            background: 'none',
                            border: 'none',
                            padding: '0.8rem 1.5rem',
                            fontSize: '1.1rem',
                            fontWeight: 600,
                            color: activeLevelId === lvl ? 'var(--primary)' : 'var(--text-muted)',
                            borderBottom: activeLevelId === lvl ? '3px solid var(--primary)' : '3px solid transparent',
                            marginBottom: '-0.6rem',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            textTransform: 'capitalize',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        {curriculum[lvl]?.title || lvl}
                    </button>
                ))}
            </div>

            <div className="modules-container mt-4" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {activeLevelData && activeLevelData.modules.map((mod, modIdx) => (
                    <div key={mod.id} className="module-group card" style={{ padding: '2rem', background: 'var(--surface-light)' }}>
                        <div className="module-header" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontWeight: 'bold' }}>
                                {modIdx + 1}
                            </div>
                            <h3 style={{ margin: 0, fontSize: '1.4rem' }}>{mod.title}</h3>
                        </div>

                        <div className="timeline-container" style={{ marginLeft: '1.25rem', paddingLeft: '2rem', borderLeft: '2px dashed var(--border-color)' }}>
                            {mod.lessons.map((lesson, idx) => {
                                // Calculate global locking: unlocked if completed, or if it is the very first lesson, or if the previous global lesson is completed.
                                const globalIdx = flattenedCurriculum.findIndex(l => l.id === lesson.id);
                                const isLocked = !lesson.completed && globalIdx > 0 && !flattenedCurriculum[globalIdx - 1].completed;

                                return (
                                    <div key={lesson.id} className={`timeline-step ${lesson.completed ? 'completed' : ''} ${isLocked ? 'locked' : ''}`} style={{ position: 'relative', marginBottom: '1.5rem', opacity: isLocked ? 0.6 : 1, transition: 'all 0.3s' }}>
                                        {/* Connecting dot overlaying the border */}
                                        <div style={{
                                            position: 'absolute',
                                            left: '-2.5rem',
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            width: '16px',
                                            height: '16px',
                                            borderRadius: '50%',
                                            background: lesson.completed ? 'var(--primary)' : (isLocked ? 'var(--text-muted)' : 'var(--bg-main)'),
                                            border: lesson.completed ? 'none' : `2px solid ${isLocked ? 'var(--text-muted)' : 'var(--primary)'}`,
                                            zIndex: 2
                                        }}></div>

                                        <div className="step-content card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', background: isLocked ? 'var(--bg-main)' : 'var(--surface)' }}>
                                            <div className="step-icon" style={{
                                                width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem',
                                                background: lesson.completed ? 'var(--primary)' : 'var(--surface-light)',
                                                color: lesson.completed ? 'white' : 'var(--primary)'
                                            }}>
                                                {isLocked ? (
                                                    <i className="fa-solid fa-lock" style={{ color: 'var(--text-muted)' }}></i>
                                                ) : lesson.completed ? (
                                                    <i className="fa-solid fa-check"></i>
                                                ) : (
                                                    <i className={`fa-solid ${lesson.type === 'vocabulary' ? 'fa-font' : lesson.type === 'grammar' ? 'fa-book' : lesson.type === 'speaking' ? 'fa-microphone' : lesson.type === 'listening' ? 'fa-headphones' : 'fa-star'}`}></i>
                                                )}
                                            </div>
                                            <div className="step-info" style={{ flexGrow: 1 }}>
                                                <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '1.1rem', color: isLocked ? 'var(--text-muted)' : 'var(--text-main)' }}>{lesson.title}</h4>
                                                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                                    {lesson.type.charAt(0).toUpperCase() + lesson.type.slice(1)} &bull; {lesson.xp} XP
                                                </p>
                                            </div>
                                            <div className="step-action">
                                                <button
                                                    className={`btn ${lesson.completed ? 'btn-outline' : 'btn-primary'}`}
                                                    onClick={() => handleLessonAction(lesson, idx, isLocked)}
                                                    disabled={isLocked}
                                                    style={{ cursor: isLocked ? 'not-allowed' : 'pointer' }}
                                                >
                                                    {lesson.completed ? 'Review' : isLocked ? 'Locked' : 'Start'}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {/* Interactive Lesson Modal */}
            {activeLesson && typeof window !== 'undefined' && createPortal(
                <div className="modal-overlay active" style={{ zIndex: 9999 }}>
                    <div className="modal-content card fade-in" style={{ width: '90%', maxWidth: '650px', padding: '2.5rem', maxHeight: '90vh', overflowY: 'auto' }}>
                        <div className="modal-header" style={{ marginBottom: '2rem' }}>
                            <h3 style={{ fontSize: '1.5rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                <i className={`fa-solid ${activeLesson.type === 'vocabulary' ? 'fa-font' : activeLesson.type === 'grammar' ? 'fa-book' : activeLesson.type === 'speaking' ? 'fa-microphone' : activeLesson.type === 'listening' ? 'fa-headphones' : 'fa-star'}`} style={{ color: 'var(--primary)' }}></i>
                                {activeLesson.completed ? 'Reviewing:' : 'Learning:'} {activeLesson.title}
                            </h3>
                            <button className="icon-btn" onClick={() => { setActiveLesson(null); setIsReadingContent(false); }} style={{ color: 'var(--text-muted)' }}>
                                <i className="fa-solid fa-times"></i>
                            </button>
                        </div>

                        {!isReadingContent ? (
                            /* Step 1: Introduction View */
                            <div className="lesson-intro text-center">
                                <div className="lesson-icon-large" style={{ fontSize: '4rem', color: 'var(--primary)', marginBottom: '1.5rem', opacity: 0.9 }}>
                                    <i className={`fa-solid ${activeLesson.type === 'vocabulary' ? 'fa-font' : activeLesson.type === 'grammar' ? 'fa-book' : activeLesson.type === 'speaking' ? 'fa-microphone' : 'fa-star'}`}></i>
                                </div>
                                <div className="lesson-body" style={{ marginBottom: '2rem', padding: '2rem', background: 'var(--bg-main)', borderRadius: '16px' }}>
                                    <h4 style={{ color: 'var(--text-main)', fontSize: '1.25rem', marginBottom: '1rem' }}>{activeLesson.content?.description || "Master this module to progress."}</h4>
                                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                                        Type: <strong>{activeLesson.type.toUpperCase()}</strong>
                                    </p>
                                    {!activeLesson.completed && (
                                        <div className="xp-reward mt-4" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#f59e0b', fontWeight: 600, background: '#f59e0b20', padding: '0.5rem 1rem', borderRadius: '30px' }}>
                                            <i className="fa-solid fa-bolt"></i>
                                            <span>+{activeLesson.xp} XP Reward</span>
                                        </div>
                                    )}
                                </div>

                                <div className="modal-actions" style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                                    <button className="btn btn-outline" onClick={() => { setActiveLesson(null); setIsReadingContent(false); }}>Cancel</button>
                                    <button className="btn btn-primary" onClick={() => setIsReadingContent(true)} style={{ minWidth: '150px' }}>
                                        View Content <i className="fa-solid fa-arrow-right ml-2"></i>
                                    </button>
                                </div>
                            </div>
                        ) : (
                            /* Step 2: Educational Material View */
                            <div className="lesson-material fade-in">
                                <div className="material-container" style={{ background: 'var(--bg-main)', borderRadius: '16px', padding: '2rem', marginBottom: '2rem' }}>

                                    {/* VOCABULARY UI */}
                                    {activeLesson.type === 'vocabulary' && activeLesson.content?.words && (
                                        <div className="vocab-list">
                                            <h4 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>Vocabulary List</h4>
                                            {activeLesson.content.words.map((w, i) => (
                                                <div key={i} className="vocab-card" style={{ background: 'var(--surface)', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', borderLeft: '4px solid var(--primary)' }}>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                                        <strong style={{ fontSize: '1.1rem', color: 'var(--text-main)' }}>{w.meaning}</strong>
                                                        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{w.word}</span>
                                                    </div>
                                                    <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>"{w.example}"</p>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* GRAMMAR UI */}
                                    {activeLesson.type === 'grammar' && activeLesson.content?.rule && (
                                        <div className="grammar-lesson">
                                            <div className="rule-box" style={{ background: 'var(--primary-light)', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem' }}>
                                                <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    <i className="fa-solid fa-lightbulb"></i> Key Rule
                                                </h4>
                                                <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: 1.6 }}>{activeLesson.content.rule}</p>
                                            </div>

                                            {activeLesson.content.questions && (
                                                <div className="practice-questions">
                                                    <h4 style={{ marginBottom: '1rem', color: 'var(--text-main)' }}>Practice Examples</h4>
                                                    {activeLesson.content.questions.map((q, i) => (
                                                        <div key={i} className="question-card" style={{ background: 'var(--surface)', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
                                                            <p style={{ fontWeight: 600, color: 'var(--text-main)', margin: '0 0 0.5rem 0' }}>Q: {q.q}</p>
                                                            <p style={{ color: 'var(--text-muted)', margin: 0 }}>A: {q.a}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {/* SPEAKING / DEFAULT UI */}
                                    {((activeLesson.type === 'speaking' || activeLesson.type === 'listening') || (!activeLesson.content?.rule && !activeLesson.content?.words)) && (
                                        <div className="speaking-lesson">
                                            <h4 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>Practice Prompts</h4>
                                            {activeLesson.content?.prompts ? (
                                                <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-main)', lineHeight: 1.8 }}>
                                                    {activeLesson.content.prompts.map((p, i) => <li key={i}>{p}</li>)}
                                                </ul>
                                            ) : (
                                                <p style={{ color: 'var(--text-muted)' }}>{activeLesson.content?.description || "Engage with real-world scenarios to build your fluency. Speak the answers out loud!"}</p>
                                            )}
                                        </div>
                                    )}

                                </div>

                                <div className="modal-actions" style={{ display: 'flex', gap: '1rem', justifyContent: 'space-between' }}>
                                    <button className="btn btn-outline" onClick={() => setIsReadingContent(false)}>
                                        <i className="fa-solid fa-arrow-left mr-2"></i> Back
                                    </button>
                                    <button className="btn btn-primary" onClick={() => { completeLesson(); setIsReadingContent(false); }} style={{ minWidth: '150px' }}>
                                        {activeLesson.completed ? 'Close Review' : 'Claim XP & Complete'}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                , document.body)}
        </section>
    );
}
