document.addEventListener('DOMContentLoaded', () => {
    // --- State Management ---
    const state = {
        theme: localStorage.getItem('theme') || 'light',
        currentView: 'auth', // 'auth', 'dashboard', etc.
        user: mockData.user,
        states: mockData.states,
        lessons: mockData.lessons.marathi,
        chatHistory: mockData.chatHistory
    };

    // --- DOM Elements ---
    const themeBtn = document.getElementById('theme-toggle');
    const rootEl = document.documentElement;
    const navItems = document.querySelectorAll('.nav-item[data-view]');
    const views = document.querySelectorAll('.view');
    const openSidebarBtn = document.getElementById('open-sidebar-btn');
    const closeSidebarBtn = document.getElementById('close-sidebar-btn');
    const sidebar = document.querySelector('.sidebar');
    const appContainer = document.getElementById('app-container');
    const authSection = document.getElementById('view-auth');

    // Auth DOM
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const toSignupBtn = document.getElementById('to-signup');
    const toLoginBtn = document.getElementById('to-login');
    const authSubtitle = document.getElementById('auth-subtitle');
    const googleLoginBtn = document.getElementById('google-login-btn');
    const googleSignupBtn = document.getElementById('google-signup-btn');

    // Profile Modal DOM
    const profileModal = document.getElementById('profile-modal');
    const closeProfileBtn = document.getElementById('close-profile-btn');
    const profileDropdownTrigger = document.getElementById('profile-dropdown-trigger');
    const profileForm = document.getElementById('profile-form');
    const editProfileName = document.getElementById('edit-profile-name');
    const editProfilePic = document.getElementById('edit-profile-pic');
    const profilePreviewImg = document.getElementById('profile-preview-img');
    const profilePreviewPlaceholder = document.getElementById('profile-preview-placeholder');
    const removePicBtn = document.getElementById('remove-pic-btn');

    // Translator DOM
    const targetLangSelect = document.getElementById('target-lang-select');
    const sourceText = document.getElementById('source-text');
    const targetText = document.getElementById('target-text');
    const translateBtn = document.getElementById('translate-btn');
    const copyTranslationBtn = document.getElementById('copy-translation-btn');

    // --- Initialization ---
    function init() {
        applyTheme(state.theme);
        populateHeader();
        populateDashboard();
        populateLanguages();
        populateLessons();
        populateTranslatorOptions();
        renderChat();
        setupEventListeners();

        // Re-init Vanilla-tilt 3D effects
        init3D();

        // Remove default mock avatar for testing blank state if desired
        // state.user.avatar = ""; 
    }

    function init3D() {
        if (typeof VanillaTilt !== 'undefined') {
            VanillaTilt.init(document.querySelectorAll(".card, .stat-card, .welcome-banner"), {
                max: 15,
                speed: 400,
                glare: true,
                "max-glare": 0.2,
                perspective: 1000
            });
        }
    }

    // --- Event Listeners ---
    function setupEventListeners() {
        // Theme Toggle
        themeBtn.addEventListener('click', () => {
            state.theme = state.theme === 'light' ? 'dark' : 'light';
            localStorage.setItem('theme', state.theme);
            applyTheme(state.theme);
        });

        // Navigation
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const viewName = item.getAttribute('data-view');
                if (viewName) switchView(viewName);
                if (window.innerWidth <= 768) toggleSidebar(false);
            });
        });

        // Mobile Sidebar
        openSidebarBtn.addEventListener('click', () => toggleSidebar(true));
        closeSidebarBtn.addEventListener('click', () => toggleSidebar(false));

        // Chat Handlers
        const sendBtn = document.getElementById('send-msg-btn');
        const chatInput = document.getElementById('chat-input');
        const voiceBtn = document.getElementById('voice-record-btn');
        const voiceFeedback = document.getElementById('voice-feedback');

        const sendMessage = () => {
            const text = chatInput.value.trim();
            if (!text) return;

            // Add user msg
            state.chatHistory.push({ role: 'user', text });
            chatInput.value = '';
            renderChat();

            // Simulate AI response
            setTimeout(() => {
                const responses = [
                    "Great pronunciation! Keep it up.",
                    "Correct grammar! Notice how the verb ending changes.",
                    "Almost! Try adding a slight emphasis on the 'r' sound.",
                    "Sahi jawabo! (Correct answer in Marathi)"
                ];
                const aiRes = responses[Math.floor(Math.random() * responses.length)];
                state.chatHistory.push({ role: 'ai', text: aiRes });
                renderChat();
            }, 1000);
        };

        sendBtn.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });

        // Voice Simulation
        let recordingTimer;
        voiceBtn.addEventListener('mousedown', () => {
            voiceBtn.classList.add('recording');
            voiceFeedback.style.display = 'block';
        });
        const stopRecording = () => {
            if (voiceBtn.classList.contains('recording')) {
                voiceBtn.classList.remove('recording');
                voiceFeedback.style.display = 'none';
                chatInput.value = "Kasa ahes tu? (Audio transcription)";
            }
        };
        voiceBtn.addEventListener('mouseup', stopRecording);
        voiceBtn.addEventListener('mouseleave', stopRecording);
        // For mobile
        voiceBtn.addEventListener('touchstart', (e) => { e.preventDefault(); voiceBtn.classList.add('recording'); voiceFeedback.style.display = 'block'; });
        voiceBtn.addEventListener('touchend', (e) => { e.preventDefault(); stopRecording(); });

        // --- Auth Handlers ---
        toSignupBtn.addEventListener('click', () => {
            loginForm.classList.remove('active');
            signupForm.classList.add('active');
            authSubtitle.textContent = 'Create an account to begin';
        });

        toLoginBtn.addEventListener('click', () => {
            signupForm.classList.remove('active');
            loginForm.classList.add('active');
            authSubtitle.textContent = 'Login to continue your language journey';
        });

        // Fake Auth Submit structure
        const handleAuthSubmit = (e, isGoogle = false) => {
            if (e) e.preventDefault();

            // Handle name extraction
            if (isGoogle) {
                state.user.name = "Google User";
                state.user.avatar = ""; // Reset avatar
            } else {
                if (e.target.id === 'signup-form') {
                    const nameInput = document.getElementById('signup-name').value;
                    if (nameInput) state.user.name = nameInput;
                } else if (e.target.id === 'login-form') {
                    const emailInput = document.getElementById('login-email').value;
                    if (emailInput) {
                        const extractedName = emailInput.split('@')[0];
                        state.user.name = extractedName.charAt(0).toUpperCase() + extractedName.slice(1);
                    }
                }
            }

            // Zero out all stats for new/fresh login
            state.user.xp = 0;
            state.user.streak = 0;
            state.user.accuracy = 0;
            state.user.wordsLearned = 0;
            state.user.recentAchievements = [];

            // Clear out lesson progress
            state.lessons.forEach(l => l.completed = false);

            // Reset Weekly Progress Graph visually
            document.querySelectorAll('.bar-chart .bar').forEach(bar => {
                bar.style.height = '0%';
                bar.style.background = '';
            });

            // Transition from auth to app
            authSection.classList.remove('active');
            appContainer.style.display = 'flex';

            // Re-init 3d on new elements
            setTimeout(init3D, 100);

            // Re-render dashboard to show new name immediately
            populateHeader();
            populateDashboard();
            switchView('dashboard');
        };

        loginForm.addEventListener('submit', (e) => handleAuthSubmit(e, false));
        signupForm.addEventListener('submit', (e) => handleAuthSubmit(e, false));
        googleLoginBtn.addEventListener('click', () => handleAuthSubmit(null, true));
        googleSignupBtn.addEventListener('click', () => handleAuthSubmit(null, true));

        // --- Profile Editor Handlers ---

        // Open Modal
        profileDropdownTrigger.addEventListener('click', () => {
            editProfileName.value = state.user.name;
            updateProfilePreview(state.user.avatar);
            profileModal.classList.add('active');
        });

        // Close Modal
        closeProfileBtn.addEventListener('click', () => {
            profileModal.classList.remove('active');
        });

        // Close on outside click
        profileModal.addEventListener('click', (e) => {
            if (e.target === profileModal) profileModal.classList.remove('active');
        });

        // Handle File input change
        editProfilePic.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    updateProfilePreview(e.target.result);
                };
                reader.readAsDataURL(file);
            }
        });

        // Remove Picture
        removePicBtn.addEventListener('click', () => {
            editProfilePic.value = ''; // clear file input
            updateProfilePreview('');
        });

        // Save Profile
        profileForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Update name
            state.user.name = editProfileName.value;

            // Update avatar if a custom src is active
            if (profilePreviewImg.style.display === 'block') {
                state.user.avatar = profilePreviewImg.src;
            } else {
                state.user.avatar = "";
            }

            // Re-render
            populateHeader();
            populateDashboard();
            profileModal.classList.remove('active');
        });

        // --- Translator Handlers ---
        translateBtn.addEventListener('click', () => {
            const textToTranslate = sourceText.value.trim();
            const targetLang = targetLangSelect.options[targetLangSelect.selectedIndex].textContent;

            if (!textToTranslate) {
                targetText.value = '';
                return;
            }

            // Simulate translation delay
            targetText.value = "Translating...";
            translateBtn.disabled = true;
            translateBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Translating';

            setTimeout(() => {
                // Fake translation logic
                targetText.value = `[Translated to ${targetLang}]: ${textToTranslate}`;
                translateBtn.disabled = false;
                translateBtn.innerHTML = '<i class="fa-solid fa-right-left"></i> Translate';

                // Add tiny XP for using translator
                state.user.xp += 5;
                populateDashboard();
            }, 800);
        });

        copyTranslationBtn.addEventListener('click', () => {
            if (targetText.value && targetText.value !== "Translating...") {
                navigator.clipboard.writeText(targetText.value);
                const originalHtml = copyTranslationBtn.innerHTML;
                copyTranslationBtn.innerHTML = '<i class="fa-solid fa-check" style="color: var(--primary);"></i>';
                setTimeout(() => {
                    copyTranslationBtn.innerHTML = originalHtml;
                }, 2000);
            }
        });
    }

    // --- Core Functions ---
    function applyTheme(theme) {
        rootEl.setAttribute('data-theme', theme);
        const icon = themeBtn.querySelector('i');
        if (theme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }

    function switchView(viewId) {
        // Update nav
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-view') === viewId) item.classList.add('active');
        });
        // Update views
        views.forEach(view => {
            view.classList.remove('active');
            if (view.id === `view-${viewId}`) view.classList.add('active');
        });
        state.currentView = viewId;
    }

    function toggleSidebar(show) {
        if (show) {
            sidebar.classList.add('open');
        } else {
            sidebar.classList.remove('open');
        }

        // Re-init tilt if switching views
        setTimeout(init3D, 100);
    }

    // --- Render Data Functions ---
    function updateProfilePreview(avatarUrl) {
        if (avatarUrl && avatarUrl.trim() !== "") {
            profilePreviewImg.src = avatarUrl;
            profilePreviewImg.style.display = 'block';
            profilePreviewPlaceholder.style.display = 'none';
        } else {
            profilePreviewImg.src = '';
            profilePreviewImg.style.display = 'none';
            profilePreviewPlaceholder.style.display = 'flex';
        }
    }

    function populateHeader() {
        const headerAvatar = document.getElementById('header-avatar');
        const headerPlaceholder = document.getElementById('header-avatar-placeholder');

        if (state.user.avatar && state.user.avatar.trim() !== "") {
            headerAvatar.src = state.user.avatar;
            headerAvatar.style.display = 'block';
            headerPlaceholder.style.display = 'none';
        } else {
            headerAvatar.style.display = 'none';
            headerPlaceholder.style.display = 'flex';
        }

        document.getElementById('header-streak').textContent = state.user.streak;
    }

    function populateDashboard() {
        document.getElementById('dash-name').textContent = state.user.name.split(' ')[0];
        document.getElementById('stat-xp').textContent = state.user.xp;
        document.getElementById('stat-words').textContent = state.user.wordsLearned;
        document.getElementById('stat-accuracy').textContent = state.user.accuracy + '%';

        const achievementsContainer = document.getElementById('dash-achievements');
        achievementsContainer.innerHTML = '';
        state.user.recentAchievements.forEach(ach => {
            achievementsContainer.innerHTML += `
                <div class="achievement-item">
                    <span class="achievement-icon">${ach.icon}</span>
                    <span class="achievement-text">${ach.title}</span>
                </div>
            `;
        });
    }

    function populateLanguages() {
        const container = document.getElementById('states-container');
        container.innerHTML = '';
        state.states.forEach(stateObj => {
            const languagesHtml = stateObj.languages.map(lang =>
                `<span class="lang-badge">${lang.name}</span>`
            ).join('');

            container.innerHTML += `
                <div class="card state-card">
                    <div class="state-header">
                        <div class="state-icon"><i class="fa-solid fa-map"></i></div>
                        <div>
                            <h3 style="font-size: 1.2rem; font-weight: 600;">${stateObj.name}</h3>
                            <p style="font-size: 0.85rem; color: var(--text-muted);">${stateObj.region} India</p>
                        </div>
                    </div>
                    <div class="state-languages">
                        ${languagesHtml}
                    </div>
                    <button class="btn btn-primary mt-3" style="width: 100%;" onclick="alert('Switching learning path context...')">Explore</button>
                </div>
            `;
        });
    }

    function populateTranslatorOptions() {
        if (!targetLangSelect) return;

        targetLangSelect.innerHTML = '';

        // Extract all unique languages from states
        const allLanguages = [];
        state.states.forEach(stateObj => {
            stateObj.languages.forEach(lang => {
                if (!allLanguages.find(l => l.id === lang.id)) {
                    allLanguages.push(lang);
                }
            });
        });

        // Sort alphabetically
        allLanguages.sort((a, b) => a.name.localeCompare(b.name));

        allLanguages.forEach(lang => {
            const option = document.createElement('option');
            option.value = lang.id;
            option.textContent = lang.name;
            if (lang.id === 'marathi') option.selected = true;
            targetLangSelect.appendChild(option);
        });
    }

    function populateLessons() {
        const container = document.getElementById('lessons-timeline');
        container.innerHTML = '';

        const getIconForType = (type) => {
            switch (type) {
                case 'vocabulary': return '<i class="fa-solid fa-book"></i>';
                case 'grammar': return '<i class="fa-solid fa-puzzle-piece"></i>';
                case 'speaking': return '<i class="fa-solid fa-microphone"></i>';
                case 'culture': return '<i class="fa-solid fa-landmark"></i>';
                default: return '<i class="fa-solid fa-star"></i>';
            }
        };

        state.lessons.forEach(lesson => {
            container.innerHTML += `
                <div class="lesson-item ${lesson.completed ? 'completed' : ''}">
                    <div class="lesson-icon">
                        ${lesson.completed ? '<i class="fa-solid fa-check"></i>' : getIconForType(lesson.type)}
                    </div>
                    <div class="lesson-details">
                        <div class="lesson-type">${lesson.type}</div>
                        <div class="lesson-title">${lesson.title}</div>
                    </div>
                    <div class="lesson-xp">+${lesson.xp} XP</div>
                </div>
            `;
        });
    }

    function renderChat() {
        const container = document.getElementById('chat-messages');
        container.innerHTML = '';
        state.chatHistory.forEach(msg => {
            container.innerHTML += `
                <div class="msg ${msg.role}">
                    ${msg.text}
                </div>
            `;
        });
        container.scrollTop = container.scrollHeight;
    }

    // Let's go!
    init();
});
