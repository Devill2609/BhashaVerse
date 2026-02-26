const mockData = {
    user: {
        name: "Aarav Sharma",
        avatar: "https://i.pravatar.cc/150?img=11",
        level: 4,
        xp: 1250,
        streak: 7,
        wordsLearned: 342,
        lessonsCompleted: 15,
        accuracy: 92,
        recentAchievements: [
            { icon: "🔥", title: "7-Day Streak" },
            { icon: "🗣️", title: "Grammar Guru" },
            { icon: "🌟", title: "Polyglot Beginner" }
        ],
        learningLanguage: "marathi"
    },
    states: [
        { id: "andhra_pradesh", name: "Andhra Pradesh", region: "South", languages: [{ id: "telugu", name: "Telugu", speakers: "81M", difficulty: "Medium", dialect: "Standard" }] },
        { id: "arunachal_pradesh", name: "Arunachal Pradesh", region: "Northeast", languages: [{ id: "nyishi", name: "Nyishi", speakers: "0.3M", difficulty: "Hard", dialect: "Tani" }, { id: "monpa", name: "Monpa", speakers: "0.1M", difficulty: "Hard", dialect: "Tibetic" }] },
        { id: "assam", name: "Assam", region: "Northeast", languages: [{ id: "assamese", name: "Assamese", speakers: "15M", difficulty: "Medium", dialect: "Standard" }, { id: "bodo", name: "Bodo", speakers: "1.4M", difficulty: "Hard", dialect: "Sino-Tibetan" }] },
        { id: "bihar", name: "Bihar", region: "East", languages: [{ id: "bhojpuri", name: "Bhojpuri", speakers: "50M", difficulty: "Medium", dialect: "Bihari" }, { id: "maithili", name: "Maithili", speakers: "33M", difficulty: "Medium", dialect: "Bihari" }] },
        { id: "chhattisgarh", name: "Chhattisgarh", region: "Central", languages: [{ id: "chhattisgarhi", name: "Chhattisgarhi", speakers: "16M", difficulty: "Easy", dialect: "Eastern Hindi" }, { id: "gondi", name: "Gondi", speakers: "2.9M", difficulty: "Hard", dialect: "Dravidian" }] },
        { id: "goa", name: "Goa", region: "West", languages: [{ id: "konkani", name: "Konkani", speakers: "2.5M", difficulty: "Medium", dialect: "Standard" }] },
        { id: "gujarat", name: "Gujarat", region: "West", languages: [{ id: "gujarati", name: "Gujarati", speakers: "55M", difficulty: "Medium", dialect: "Standard" }, { id: "kutchi", name: "Kutchi", speakers: "1M", difficulty: "Medium", dialect: "Sindhi Dialect" }] },
        { id: "haryana", name: "Haryana", region: "North", languages: [{ id: "haryanvi", name: "Haryanvi", speakers: "9.8M", difficulty: "Easy", dialect: "Western Hindi" }] },
        { id: "himachal_pradesh", name: "Himachal Pradesh", region: "North", languages: [{ id: "pahari", name: "Pahari", speakers: "3M", difficulty: "Medium", dialect: "Western Pahari" }, { id: "kangri", name: "Kangri", speakers: "1.1M", difficulty: "Medium", dialect: "Indo-Aryan" }] },
        { id: "jharkhand", name: "Jharkhand", region: "East", languages: [{ id: "santali", name: "Santali", speakers: "7.3M", difficulty: "Hard", dialect: "Munda" }, { id: "khortha", name: "Khortha", speakers: "8M", difficulty: "Medium", dialect: "Magahi" }] },
        { id: "karnataka", name: "Karnataka", region: "South", languages: [{ id: "kannada", name: "Kannada", speakers: "43M", difficulty: "Hard", dialect: "Standard" }, { id: "tulu", name: "Tulu", speakers: "1.9M", difficulty: "Hard", dialect: "Dravidian" }] },
        { id: "kerala", name: "Kerala", region: "South", languages: [{ id: "malayalam", name: "Malayalam", speakers: "33M", difficulty: "Hard", dialect: "Standard" }] },
        { id: "madhya_pradesh", name: "Madhya Pradesh", region: "Central", languages: [{ id: "bundeli", name: "Bundeli", speakers: "5.6M", difficulty: "Easy", dialect: "Central Indo-Aryan" }, { id: "malvi", name: "Malvi", speakers: "5M", difficulty: "Medium", dialect: "Rajasthani" }] },
        { id: "maharashtra", name: "Maharashtra", region: "West", languages: [{ id: "marathi", name: "Marathi", speakers: "83M", difficulty: "Medium", dialect: "Standard" }, { id: "varhadi", name: "Varhadi", speakers: "5M", difficulty: "Medium", dialect: "Regional variant" }] },
        { id: "manipur", name: "Manipur", region: "Northeast", languages: [{ id: "manipuri", name: "Meitei (Manipuri)", speakers: "1.7M", difficulty: "Hard", dialect: "Sino-Tibetan" }] },
        { id: "meghalaya", name: "Meghalaya", region: "Northeast", languages: [{ id: "khasi", name: "Khasi", speakers: "1.4M", difficulty: "Hard", dialect: "Austroasiatic" }, { id: "garo", name: "Garo", speakers: "1.1M", difficulty: "Hard", dialect: "Sino-Tibetan" }] },
        { id: "mizoram", name: "Mizoram", region: "Northeast", languages: [{ id: "mizo", name: "Mizo", speakers: "0.8M", difficulty: "Hard", dialect: "Sino-Tibetan" }] },
        { id: "nagaland", name: "Nagaland", region: "Northeast", languages: [{ id: "konyak", name: "Konyak", speakers: "0.2M", difficulty: "Hard", dialect: "Sino-Tibetan" }, { id: "ao", name: "Ao", speakers: "0.2M", difficulty: "Hard", dialect: "Sino-Tibetan" }] },
        { id: "odisha", name: "Odisha", region: "East", languages: [{ id: "odia", name: "Odia", speakers: "34M", difficulty: "Medium", dialect: "Standard" }, { id: "sambalpuri", name: "Sambalpuri", speakers: "2.5M", difficulty: "Medium", dialect: "Western Odia" }] },
        { id: "punjab", name: "Punjab", region: "North", languages: [{ id: "punjabi", name: "Punjabi", speakers: "33M", difficulty: "Medium", dialect: "Majhi" }] },
        { id: "rajasthan", name: "Rajasthan", region: "North", languages: [{ id: "marwari", name: "Marwari", speakers: "7.8M", difficulty: "Medium", dialect: "Rajasthani" }, { id: "mewari", name: "Mewari", speakers: "5M", difficulty: "Medium", dialect: "Rajasthani" }] },
        { id: "sikkim", name: "Sikkim", region: "Northeast", languages: [{ id: "sikimmese", name: "Sikkimese", speakers: "0.08M", difficulty: "Hard", dialect: "Tibetic" }, { id: "lepcha", name: "Lepcha", speakers: "0.04M", difficulty: "Hard", dialect: "Sino-Tibetan" }] },
        { id: "tamil_nadu", name: "Tamil Nadu", region: "South", languages: [{ id: "tamil", name: "Tamil", speakers: "69M", difficulty: "Hard", dialect: "Standard" }] },
        { id: "telangana", name: "Telangana", region: "South", languages: [{ id: "telugu", name: "Telugu", speakers: "81M", difficulty: "Medium", dialect: "Standard" }, { id: "deccani", name: "Deccani Urdu", speakers: "5M", difficulty: "Medium", dialect: "Indo-Aryan" }] },
        { id: "tripura", name: "Tripura", region: "Northeast", languages: [{ id: "kokborok", name: "Kokborok", speakers: "1M", difficulty: "Hard", dialect: "Sino-Tibetan" }] },
        { id: "uttar_pradesh", name: "Uttar Pradesh", region: "North", languages: [{ id: "awadhi", name: "Awadhi", speakers: "38M", difficulty: "Easy", dialect: "Eastern Hindi" }, { id: "bhojpuri", name: "Bhojpuri", speakers: "50M", difficulty: "Medium", dialect: "Bihari" }] },
        { id: "uttarakhand", name: "Uttarakhand", region: "North", languages: [{ id: "garhwali", name: "Garhwali", speakers: "2.5M", difficulty: "Medium", dialect: "Pahari" }, { id: "kumaoni", name: "Kumaoni", speakers: "2M", difficulty: "Medium", dialect: "Pahari" }] },
        { id: "west_bengal", name: "West Bengal", region: "East", languages: [{ id: "bengali", name: "Bengali", speakers: "97M", difficulty: "Medium", dialect: "Standard" }, { id: "santali", name: "Santali", speakers: "7.3M", difficulty: "Hard", dialect: "Munda" }] }
    ],
    lessons: {
        marathi: [
            { id: "l1", title: "Greetings & Basics", type: "vocabulary", xp: 50, completed: true },
            { id: "l2", title: "Numbers & Counting", type: "vocabulary", xp: 50, completed: true },
            { id: "l3", title: "Present Tense verbs", type: "grammar", xp: 100, completed: false },
            { id: "l4", title: "Ordering Food", type: "speaking", xp: 150, completed: false },
            { id: "l5", title: "Ganesh Chaturthi Festivities", type: "culture", xp: 80, completed: false }
        ]
    },
    chatHistory: [
        { role: "ai", text: "Namaskara! Ready for your Marathi practice today? Let's start with a simple greeting." }
    ]
};
