// Safe localStorage wrapper for file:// and restricted environments
const safeStorage = {
    get: (key, defaultValue = null) => {
        try { const v = localStorage.getItem(key); return v !== null ? v : defaultValue; } catch(e) { return defaultValue; }
    },
    set: (key, value) => {
        try { localStorage.setItem(key, value); } catch(e) {}
    },
    remove: (key) => {
        try { localStorage.removeItem(key); } catch(e) {}
    }
};

// ================================================================
// 1. CONFIGURATION API
// ================================================================
const API_QURANCOM = 'https://api.quran.com/api/v4';
const API_ALQURAN  = 'https://api.alquran.cloud/v1';
const EVERYAYAH_BASE = 'https://everyayah.com/data/Alafasy_128kbps/';

// ================================================================
// 2. LISTE COMPLÈTE DES 114 SOURATES
// ================================================================
const surahNames = [
    { id: 1, ar: 'الفاتحة', fr: 'Al-Fâtiha' },
    { id: 2, ar: 'البقرة', fr: 'Al-Baqarah' },
    { id: 3, ar: 'آل عمران', fr: 'Âl-Imrân' },
    { id: 4, ar: 'النساء', fr: 'An-Nisâ' },
    { id: 5, ar: 'المائدة', fr: 'Al-Mâ\'idah' },
    { id: 6, ar: 'الأنعام', fr: 'Al-An\'âm' },
    { id: 7, ar: 'الأعراف', fr: 'Al-A\'râf' },
    { id: 8, ar: 'الأنفال', fr: 'Al-Anfâl' },
    { id: 9, ar: 'التوبة', fr: 'At-Tawbah' },
    { id: 10, ar: 'يونس', fr: 'Yûnus' },
    { id: 11, ar: 'هود', fr: 'Hûd' },
    { id: 12, ar: 'يوسف', fr: 'Yûsuf' },
    { id: 13, ar: 'الرعد', fr: 'Ar-Ra\'d' },
    { id: 14, ar: 'إبراهيم', fr: 'Ibrâhîm' },
    { id: 15, ar: 'الحجر', fr: 'Al-Hijr' },
    { id: 16, ar: 'النحل', fr: 'An-Nahl' },
    { id: 17, ar: 'الإسراء', fr: 'Al-Isrâ' },
    { id: 18, ar: 'الكهف', fr: 'Al-Kahf' },
    { id: 19, ar: 'مريم', fr: 'Maryam' },
    { id: 20, ar: 'طه', fr: 'Tâ-Hâ' },
    { id: 21, ar: 'الأنبياء', fr: 'Al-Anbiyâ' },
    { id: 22, ar: 'الحج', fr: 'Al-Hajj' },
    { id: 23, ar: 'المؤمنون', fr: 'Al-Mu\'minûn' },
    { id: 24, ar: 'النور', fr: 'An-Nûr' },
    { id: 25, ar: 'الفرقان', fr: 'Al-Furqân' },
    { id: 26, ar: 'الشعراء', fr: 'Ash-Shu\'arâ' },
    { id: 27, ar: 'النمل', fr: 'An-Naml' },
    { id: 28, ar: 'القصص', fr: 'Al-Qasas' },
    { id: 29, ar: 'العنكبوت', fr: 'Al-\'Ankabût' },
    { id: 30, ar: 'الروم', fr: 'Ar-Rûm' },
    { id: 31, ar: 'لقمان', fr: 'Luqmân' },
    { id: 32, ar: 'السجدة', fr: 'As-Sajdah' },
    { id: 33, ar: 'الأحزاب', fr: 'Al-Ahzâb' },
    { id: 34, ar: 'سبأ', fr: 'Saba' },
    { id: 35, ar: 'فاطر', fr: 'Fâtir' },
    { id: 36, ar: 'يس', fr: 'Yâ-Sîn' },
    { id: 37, ar: 'الصافات', fr: 'As-Sâffât' },
    { id: 38, ar: 'ص', fr: 'Sâd' },
    { id: 39, ar: 'الزمر', fr: 'Az-Zumar' },
    { id: 40, ar: 'غافر', fr: 'Ghâfir' },
    { id: 41, ar: 'فصلت', fr: 'Fussilat' },
    { id: 42, ar: 'الشورى', fr: 'Ash-Shûrâ' },
    { id: 43, ar: 'الزخرف', fr: 'Az-Zukhruf' },
    { id: 44, ar: 'الدخان', fr: 'Ad-Dukhân' },
    { id: 45, ar: 'الجاثية', fr: 'Al-Jâthiyah' },
    { id: 46, ar: 'الأحقاف', fr: 'Al-Ahqâf' },
    { id: 47, ar: 'محمد', fr: 'Muhammad' },
    { id: 48, ar: 'الفتح', fr: 'Al-Fath' },
    { id: 49, ar: 'الحجرات', fr: 'Al-Hujurât' },
    { id: 50, ar: 'ق', fr: 'Qâf' },
    { id: 51, ar: 'الذاريات', fr: 'Adh-Dhâriyât' },
    { id: 52, ar: 'الطور', fr: 'At-Tûr' },
    { id: 53, ar: 'النجم', fr: 'An-Najm' },
    { id: 54, ar: 'القمر', fr: 'Al-Qamar' },
    { id: 55, ar: 'الرحمن', fr: 'Ar-Rahmân' },
    { id: 56, ar: 'الواقعة', fr: 'Al-Wâqi\'ah' },
    { id: 57, ar: 'الحديد', fr: 'Al-Hadîd' },
    { id: 58, ar: 'المجادلة', fr: 'Al-Mujâdilah' },
    { id: 59, ar: 'الحشر', fr: 'Al-Hashr' },
    { id: 60, ar: 'الممتحنة', fr: 'Al-Mumtahanah' },
    { id: 61, ar: 'الصف', fr: 'As-Saff' },
    { id: 62, ar: 'الجمعة', fr: 'Al-Jumu\'ah' },
    { id: 63, ar: 'المنافقون', fr: 'Al-Munâfiqûn' },
    { id: 64, ar: 'التغابن', fr: 'At-Taghâbun' },
    { id: 65, ar: 'الطلاق', fr: 'At-Talâq' },
    { id: 66, ar: 'التحريم', fr: 'At-Tahrîm' },
    { id: 67, ar: 'الملك', fr: 'Al-Mulk' },
    { id: 68, ar: 'القلم', fr: 'Al-Qalam' },
    { id: 69, ar: 'الحاقة', fr: 'Al-Hâqqah' },
    { id: 70, ar: 'المعارج', fr: 'Al-Ma\'ârij' },
    { id: 71, ar: 'نوح', fr: 'Nûh' },
    { id: 72, ar: 'الجن', fr: 'Al-Jinn' },
    { id: 73, ar: 'المزمل', fr: 'Al-Muzzammil' },
    { id: 74, ar: 'المدثر', fr: 'Al-Muddaththir' },
    { id: 75, ar: 'القيامة', fr: 'Al-Qiyâmah' },
    { id: 76, ar: 'الإنسان', fr: 'Al-Insân' },
    { id: 77, ar: 'المرسلات', fr: 'Al-Mursalât' },
    { id: 78, ar: 'النبأ', fr: 'An-Naba' },
    { id: 79, ar: 'النازعات', fr: 'An-Nâzi\'ât' },
    { id: 80, ar: 'عبس', fr: 'Abasa' },
    { id: 81, ar: 'التكوير', fr: 'At-Takwîr' },
    { id: 82, ar: 'الانفطار', fr: 'Al-Infitâr' },
    { id: 83, ar: 'المطففين', fr: 'Al-Mutaffifîn' },
    { id: 84, ar: 'الانشقاق', fr: 'Al-Inshiqâq' },
    { id: 85, ar: 'البروج', fr: 'Al-Burûj' },
    { id: 86, ar: 'الطارق', fr: 'At-Târiq' },
    { id: 87, ar: 'الأعلى', fr: 'Al-A\'lâ' },
    { id: 88, ar: 'الغاشية', fr: 'Al-Ghâshiyah' },
    { id: 89, ar: 'الفجر', fr: 'Al-Fajr' },
    { id: 90, ar: 'البلد', fr: 'Al-Balad' },
    { id: 91, ar: 'الشمس', fr: 'Ash-Shams' },
    { id: 92, ar: 'الليل', fr: 'Al-Layl' },
    { id: 93, ar: 'الضحى', fr: 'Ad-Duhâ' },
    { id: 94, ar: 'الشرح', fr: 'Ash-Sharh' },
    { id: 95, ar: 'التين', fr: 'At-Tîn' },
    { id: 96, ar: 'العلق', fr: 'Al-\'Alaq' },
    { id: 97, ar: 'القدر', fr: 'Al-Qadr' },
    { id: 98, ar: 'البينة', fr: 'Al-Bayyinah' },
    { id: 99, ar: 'الزلزلة', fr: 'Az-Zalzalah' },
    { id: 100, ar: 'العاديات', fr: 'Al-\'Âdiyât' },
    { id: 101, ar: 'القارعة', fr: 'Al-Qâri\'ah' },
    { id: 102, ar: 'التكاثر', fr: 'At-Takâthur' },
    { id: 103, ar: 'العصر', fr: 'Al-\'Asr' },
    { id: 104, ar: 'الهمزة', fr: 'Al-Humazah' },
    { id: 105, ar: 'الفيل', fr: 'Al-Fîl' },
    { id: 106, ar: 'قريش', fr: 'Quraysh' },
    { id: 107, ar: 'الماعون', fr: 'Al-Mâ\'ûn' },
    { id: 108, ar: 'الكوثر', fr: 'Al-Kawthar' },
    { id: 109, ar: 'الكافرون', fr: 'Al-Kâfirûn' },
    { id: 110, ar: 'النصر', fr: 'An-Nasr' },
    { id: 111, ar: 'المسد', fr: 'Al-Masad' },
    { id: 112, ar: 'الإخلاص', fr: 'Al-Ikhlâs' },
    { id: 113, ar: 'الفلق', fr: 'Al-Falaq' },
    { id: 114, ar: 'الناس', fr: 'An-Nâs' }
];

// ================================================================
// 3. CONVERSION CHIFFRES ARABES & ÉCHAPPEMENT HTML
// ================================================================
function toArabicNumber(num) {
    const arabic = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
    return num.toString().split('').map(d => arabic[parseInt(d)]).join('');
}

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// ================================================================
// 4. ÉLÉMENTS DOM
// ================================================================
const surahListEl = document.getElementById('surahList');
const versesContainer = document.getElementById('versesContainer');
const surahTitle = document.getElementById('surahTitle');
const bismillah = document.getElementById('bismillah');
const settingsToggle = document.getElementById('settingsToggle');
const notesToggle = document.getElementById('notesToggle');
const bookmarksToggle = document.getElementById('bookmarksToggle');
const notesPanel = document.getElementById('notesPanel');
const closeNotesPanel = document.getElementById('closeNotesPanel');
const noteTargetSelect = document.getElementById('noteTargetSelect');
const noteSurahSelect = document.getElementById('noteSurahSelect');
const noteVerseSelects = document.getElementById('noteVerseSelects');
const noteFromVerse = document.getElementById('noteFromVerse');
const noteToVerse = document.getElementById('noteToVerse');
const noteTextInput = document.getElementById('noteTextInput');
const saveNoteBtn = document.getElementById('saveNoteBtn');
const cancelNoteEditBtn = document.getElementById('cancelNoteEditBtn');
const notesList = document.getElementById('notesList');
const notesComposer = document.getElementById('notesComposer');
const newNoteBtn = document.getElementById('newNoteBtn');
const dragHandle = document.getElementById('dragHandle');
const languageSelect = document.getElementById('languageSelect');
const autoPlayBtn = document.getElementById('autoPlayBtn');
const mainElement = document.getElementById('main');

const bookmarksPanel = document.getElementById('bookmarksPanel');
const closeBookmarksPanel = document.getElementById('closeBookmarksPanel');
const bookmarkSurahSelect = document.getElementById('bookmarkSurahSelect');
const bookmarkTargetSelect = document.getElementById('bookmarkTargetSelect');
const bookmarkVerseSelects = document.getElementById('bookmarkVerseSelects');
const bookmarkFromVerse = document.getElementById('bookmarkFromVerse');
const bookmarkToVerse = document.getElementById('bookmarkToVerse');
const bookmarkLabelInput = document.getElementById('bookmarkLabelInput');
const saveBookmarkBtn = document.getElementById('saveBookmarkBtn');
const cancelBookmarkEditBtn = document.getElementById('cancelBookmarkEditBtn');
const bookmarksList = document.getElementById('bookmarksList');
const bookmarksComposer = document.getElementById('bookmarksComposer');
const newBookmarkBtn = document.getElementById('newBookmarkBtn');

const floatingContainer = document.getElementById('floatingButtons');
const floatAutoPlayCheck = document.getElementById('floatAutoPlay');
const floatNotesCheck = document.getElementById('floatNotes');
const floatBookmarksCheck = document.getElementById('floatBookmarks');
const floatSettingsCheck = document.getElementById('floatSettings');

const toastContainer = document.getElementById('toastContainer');

const customThemeName = document.getElementById('customThemeName');
const customThemeActionBtn = document.getElementById('customThemeActionBtn');
const customThemesList = document.getElementById('customThemesList');

const settingsCloseBtn = document.getElementById('settingsCloseBtn');

// New feature elements
const readingProgressBar = document.getElementById('readingProgressBar');
const verseSearchInput = document.getElementById('verseSearchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const resumeBanner = document.getElementById('resumeBanner');
const resumeText = document.getElementById('resumeText');
const resumeBtn = document.getElementById('resumeBtn');
const dismissResumeBtn = document.getElementById('dismissResumeBtn');
const copyModeSelect = document.getElementById('copyModeSelect');
const shortcutsToggle = document.getElementById('shortcutsToggle');
const noteDisplayModeSelect = document.getElementById('noteDisplayMode');
const bookmarkDisplayModeSelect = document.getElementById('bookmarkDisplayMode');
const autoPlayDisplayModeSelect = document.getElementById('autoPlayDisplayMode');
const tafsirDisplayModeSelect = document.getElementById('tafsirDisplayMode');
const copyDisplayModeSelect = document.getElementById('copyDisplayMode');

// ================================================================
// PANEL MANAGER: only one panel open at a time + z-index stacking
// ================================================================
function closeAllPanels() {
    if (notesPanel) {
        notesPanel.classList.remove('open');
        notesPanel.style.transform = '';
    }
    if (bookmarksPanel) {
        bookmarksPanel.classList.remove('open');
        bookmarksPanel.style.transform = '';
    }
    if (settingsPanel) {
        settingsPanel.classList.remove('open');
        settingsPanel.style.transform = '';
    }
}

let panelZIndex = 1200;
function bringPanelToFront(panel) {
    if (!panel) return;
    panelZIndex++;
    panel.style.zIndex = panelZIndex;
}

const fontSizeSlider = document.getElementById('fontSizeSlider');
const fontSizeValue = document.getElementById('fontSizeValue');
const boldToggle = document.getElementById('boldToggle');
const monospaceToggle = document.getElementById('monospaceToggle');

// ================================================================
// 5. INTERNATIONALISATION (abrégée – français par défaut)
// ================================================================
const UI_TRANSLATIONS = {
    fr: {
        appTitle: 'Al-Quran Pro',
        settingsTitle: 'Paramètres',
        fontSizeLabel: '📏 Taille du texte',
        boldLabel: '💪 Gras',
        monoLabel: '🔤 Monospace',
        languageLabel: '🌐 Langue',
        reciterLabel: '🎙️ Récitateur',
        colorSectionLabel: '🎨 Personnalisation des couleurs',
        themeLabel: '🎨 Thèmes prédéfinis',
        resetColors: '🔄 Réinitialiser les couleurs',
        resetSettings: '🔄 Réinitialiser tous les paramètres',
        startAutoPlay: '🟢 Démarrer la lecture automatique 🟢',
        stopAutoPlay: '🛑 Arrêter la lecture automatique 🛑',
        selectSurah: '👈 Choisis une sourate',
        emptyState: '🌟 Clique sur une sourate à gauche pour commencer ta lecture.',
        loading: '📖 Chargement',
        loadingError: '❌ Erreur lors du chargement. Réessaie plus tard.',
        listen: 'Écouter',
        repeat: 'Stop',
        noAudio: 'Aucun audio n\'est disponible pour le premier verset de cette sourate.',
        audioBlocked: 'La lecture audio a été bloquée.',
        audioError: 'Impossible de lire cet audio. Lecture continue arrêtée.',
        surahTranslationLabel: 'Traduction de la sourate',
        settingsButtonLabel: 'Ouvrir les paramètres',
        autoOption: 'Auto (navigateur)',
        chapterNotAvailable: 'Traduction de la sourate indisponible.',
        bookmarks: 'Signets',
        addBookmark: '+ Nouveau signet',
        close: '✕',
        saveBookmark: 'Enregistrer le signet',
        saveNote: 'Enregistrer la note',
        cancel: 'Annuler',
        jump: 'Aller',
        delete: 'Supprimer',
        edit: 'Modifier',
        noteTextLabel: 'Note',
        notePlaceholder: 'Écris ta note ici...',
        targetLabel: 'Cible',
        targetSurah: 'Sourate',
        targetSingleVerse: 'Verset unique',
        targetMultipleVerses: 'Plusieurs versets',
        fromVerse: 'Du verset',
        toVerse: 'Au verset',
        surahLabel: 'Sourate',
        bookmarkLabel: 'Libellé (optionnel)',
        bookmarkLabelPlaceholder: 'ex. Apprentissage, Enseignement, Lecture...',
        toastNoteSaved: 'Note enregistrée avec succès !',
        toastBookmarkSaved: 'Signet enregistré !',
        toastBookmarkDeleted: 'Signet supprimé.',
        toastNoteDeleted: 'Note supprimée.',
        noNotes: 'Aucune note pour le moment.',
        noBookmarks: 'Aucun signet pour le moment.',
        duplicateBookmark: 'Ce signet existe déjà.',
        customThemePlaceholder: 'Nom du thème',
        customThemeCreate: '+ Créer',
        customThemeSave: 'Enregistrer',
        customThemeSaved: 'Thème personnalisé enregistré !',
        customThemeDeleted: 'Thème personnalisé supprimé.',
        notes: 'Notes',
        addNote: '+ Nouvelle note',
        nextSurah: '▶️ Passage à la sourate suivante…'
    },
    en: {
        appTitle: 'Al-Quran Pro',
        settingsTitle: 'Settings',
        fontSizeLabel: '📏 Text size',
        boldLabel: '💪 Bold',
        monoLabel: '🔤 Monospace',
        languageLabel: '🌐 Language',
        reciterLabel: '🎙️ Reciter',
        colorSectionLabel: '🎨 Color customization',
        themeLabel: '🎨 Preset themes',
        resetColors: '🔄 Reset colors',
        resetSettings: '🔄 Reset all settings',
        startAutoPlay: '🟢 Start the automatic reading 🟢',
        stopAutoPlay: '🛑 Stop the automatic reading 🛑',
        selectSurah: '👈 Choose a surah',
        emptyState: '🌟 Click a surah on the left to start reading.',
        loading: '📖 Loading',
        loadingError: '❌ Error while loading. Please try again later.',
        listen: 'Listen',
        repeat: 'Stop',
        noAudio: 'No audio is available for the first verse of this surah.',
        audioBlocked: 'Audio playback was blocked.',
        audioError: 'Unable to play this audio. Continuous playback stopped.',
        surahTranslationLabel: 'Surah translation',
        settingsButtonLabel: 'Open settings',
        autoOption: 'Auto (browser)',
        chapterNotAvailable: 'Surah translation not available.',
        bookmarks: 'Bookmarks',
        addBookmark: '+ New bookmark',
        close: '✕',
        saveBookmark: 'Save bookmark',
        saveNote: 'Save note',
        cancel: 'Cancel',
        jump: 'Jump',
        delete: 'Delete',
        edit: 'Edit',
        noteTextLabel: 'Note',
        notePlaceholder: 'Write your note here...',
        targetLabel: 'Target',
        targetSurah: 'Surah',
        targetSingleVerse: 'Single verse',
        targetMultipleVerses: 'Multiple verses',
        fromVerse: 'From verse',
        toVerse: 'To verse',
        surahLabel: 'Surah',
        bookmarkLabel: 'Label (optional)',
        bookmarkLabelPlaceholder: 'e.g. Learning, Teaching, Reading...',
        toastNoteSaved: 'Note saved successfully!',
        toastBookmarkSaved: 'Bookmark saved!',
        toastBookmarkDeleted: 'Bookmark deleted.',
        toastNoteDeleted: 'Note deleted.',
        noNotes: 'No notes yet.',
        noBookmarks: 'No bookmarks yet.',
        duplicateBookmark: 'This bookmark already exists.',
        customThemePlaceholder: 'Theme name',
        customThemeCreate: '+ Create',
        customThemeSave: 'Save',
        customThemeSaved: 'Custom theme saved!',
        customThemeDeleted: 'Custom theme deleted.',
        notes: 'Notes',
        addNote: '+ New note',
        nextSurah: '▶️ Playing next surah…'
    }
};

let chapterMetadataCache = {};
let chapterInfoMap = new Map();
let verseTranslationCache = {};
let currentLanguageCode = 'fr';
let selectedLanguageSetting = safeStorage.get('quran-language') || 'auto';
let currentSurahVerseCount = 0;
let currentNotes = [];
let editingNoteId = null;

let currentBookmarks = [];
let editingBookmarkId = null;

// New feature state
let lastReadPosition = null;
let searchQuery = '';
let tafsirPanel = null;
let isTranslationHidden = false;
let shortcutsEnabled = safeStorage.get('quran-shortcuts-enabled') !== 'false'; // default true
let copyMode = safeStorage.get('quran-copy-mode') || 'both'; // 'arabic', 'translation', 'both'

let noteDisplayMode = safeStorage.get('quran-note-display') || 'show';
let bookmarkDisplayMode = safeStorage.get('quran-bookmark-display') || 'show';
let autoPlayDisplayMode = safeStorage.get('quran-autoplay-display') || 'show';
let tafsirDisplayMode = safeStorage.get('quran-tafsir-display') || 'show';
let copyDisplayMode = safeStorage.get('quran-copy-display') || 'show';

let isBold = safeStorage.get('quran-bold') === 'true';
let isMonospace = safeStorage.get('quran-monospace') === 'true';

let customThemes = [];
let isCustomThemeRecording = false;

const SUPPORTED_LANGUAGE_CODES = ['fr', 'en', 'ar', 'zh', 'es', 'de', 'id', 'ru'];

function normalizeLanguageCode(code) {
    if (!code) return 'en';
    const cleaned = code.toLowerCase();
    if (cleaned.startsWith('zh')) return 'zh';
    if (cleaned.startsWith('fr')) return 'fr';
    if (cleaned.startsWith('ar')) return 'ar';
    if (cleaned.startsWith('es')) return 'es';
    if (cleaned.startsWith('de')) return 'de';
    if (cleaned.startsWith('id')) return 'id';
    if (cleaned.startsWith('ru')) return 'ru';
    if (cleaned.startsWith('en')) return 'en';
    return cleaned.split('-')[0];
}

function getBrowserLanguage() {
    const browserLanguages = Array.isArray(navigator.languages) ? navigator.languages : [navigator.language];
    for (const value of browserLanguages) {
        const normalized = normalizeLanguageCode(value);
        if (SUPPORTED_LANGUAGE_CODES.includes(normalized)) return normalized;
    }
    return 'fr';
}

function resolveLanguageCode(setting = selectedLanguageSetting) {
    if (setting && setting !== 'auto') return normalizeLanguageCode(setting);
    return getBrowserLanguage();
}

function getUiText(key) {
    const lang = normalizeLanguageCode(currentLanguageCode);
    const translations = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;
    return translations[key] || UI_TRANSLATIONS.en[key] || key;
}

function applyUiTranslations() {
    currentLanguageCode = resolveLanguageCode(selectedLanguageSetting);
    document.documentElement.lang = currentLanguageCode;
    document.title = `📖 ${getUiText('appTitle')}`;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (key) el.textContent = getUiText(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.dataset.i18nPlaceholder;
        if (key) el.placeholder = getUiText(key);
    });

    if (dragHandle) dragHandle.innerHTML = `<span>⠿</span> ${getUiText('settingsTitle')}`;
    if (settingsToggle) settingsToggle.setAttribute('aria-label', getUiText('settingsButtonLabel'));
    if (languageSelect) {
        languageSelect.value = selectedLanguageSetting;
        const autoOption = languageSelect.querySelector('option[value="auto"]');
        if (autoOption) autoOption.textContent = getUiText('autoOption');
    }
    if (autoPlayBtn) updateAutoPlayButton();
    if (bookmarksPanel) {
        const header = bookmarksPanel.querySelector('.bookmarks-header h3');
        if (header) header.textContent = '🔖 ' + getUiText('bookmarks');
        if (newBookmarkBtn) newBookmarkBtn.textContent = getUiText('addBookmark');
        if (closeBookmarksPanel) closeBookmarksPanel.textContent = getUiText('close');
        if (saveBookmarkBtn) saveBookmarkBtn.textContent = getUiText('saveBookmark');
        if (cancelBookmarkEditBtn) cancelBookmarkEditBtn.textContent = getUiText('cancel');
    }
    if (notesPanel) {
        const notesHeader = notesPanel.querySelector('.notes-header h3');
        if (notesHeader) notesHeader.textContent = '📝 ' + getUiText('notes');
        if (newNoteBtn) newNoteBtn.textContent = getUiText('addNote');
        if (closeNotesPanel) closeNotesPanel.textContent = getUiText('close');
        if (saveNoteBtn) saveNoteBtn.textContent = getUiText('saveNote');
        if (cancelNoteEditBtn) cancelNoteEditBtn.textContent = getUiText('cancel');
    }

    if (customThemeActionBtn) {
        customThemeActionBtn.textContent = isCustomThemeRecording ? getUiText('customThemeSave') : getUiText('customThemeCreate');
        customThemeActionBtn.classList.toggle('recording', isCustomThemeRecording);
    }
    if (customThemeName) customThemeName.placeholder = getUiText('customThemePlaceholder');
}

// ================================================================
// 6. CHARGEMENT DES MÉTADONNÉES DES SOURATES
// ================================================================
async function loadChapterMetadata(langCode) {
    const cacheKey = `chapters-${langCode}`;
    if (chapterMetadataCache[cacheKey]) return chapterMetadataCache[cacheKey];
    try {
        const res = await fetch(`${API_QURANCOM}/chapters?language=${langCode}`);
        if (!res.ok) throw new Error(`Chapter metadata unavailable for ${langCode}`);
        const data = await res.json();
        const map = new Map();
        (data.chapters || []).forEach(chapter => {
            map.set(chapter.id, {
                translatedName: chapter.translated_name?.name || chapter.name_simple || '',
                arabicName: chapter.name_arabic || chapter.name_simple || '',
                simpleName: chapter.name_simple || ''
            });
        });
        chapterMetadataCache[cacheKey] = map;
        return map;
    } catch (error) {
        console.warn(`⚠️ Unable to load surah translations for ${langCode}:`, error.message);
        return new Map();
    }
}

async function ensureChapterMetadata(langCode = currentLanguageCode) {
    const primary = await loadChapterMetadata(langCode);
    if (primary.size > 0 || langCode === 'en') return primary;
    return loadChapterMetadata('en');
}

function getFallbackSurahTranslation(surahId, langCode = currentLanguageCode) {
    const lang = normalizeLanguageCode(langCode);
    const surah = surahNames.find(item => item.id === surahId);
    if (!surah) return '';
    switch (lang) {
        case 'ar': return surah.ar;
        case 'zh': return `第${surahId}章`;
        case 'fr': return surah.fr;
        case 'en': default: return surah.fr;
    }
}

function getSurahTranslation(surahId, langCode = currentLanguageCode) {
    const metadata = chapterInfoMap.get(surahId);
    if (metadata?.translatedName) return metadata.translatedName;
    const fallback = chapterMetadataCache['chapters-en']?.get(surahId);
    if (fallback?.translatedName) return fallback.translatedName;
    return getFallbackSurahTranslation(surahId, langCode);
}

function getSurahPhoneticName(surahId) {
    const surah = surahNames.find(item => item.id === surahId);
    return surah?.fr || '';
}

function getTranslationCode(langCode = currentLanguageCode) {
    const normalized = normalizeLanguageCode(langCode);
    switch (normalized) {
        case 'ar': return 'ar.muyassar';
        case 'fr': return 'fr.hamidullah';
        case 'es': return 'es.pik';
        case 'de': return 'de.aburiel';
        case 'id': return 'id.indonesian';
        case 'ru': return 'en.asad';
        case 'zh': return 'en.asad';
        case 'en': default: return 'en.asad';
    }
}

async function getVerseTranslations(surahId, langCode = currentLanguageCode) {
    const normalized = normalizeLanguageCode(langCode);
    const cacheKey = `${surahId}-${normalized}`;
    if (verseTranslationCache[cacheKey]) return verseTranslationCache[cacheKey];

    const translationCode = getTranslationCode(normalized);
    const url = `${API_ALQURAN}/surah/${surahId}/${translationCode}`;

    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`Translation unavailable for ${translationCode}`);
        const data = await res.json();
        const ayahs = data?.data?.ayahs || [];
        const translationMap = new Map();
        ayahs.forEach(ayah => {
            const verseNum = ayah.numberInSurah || ayah.number || 0;
            const translationText = ayah.text || ayah.translation || '';
            if (verseNum && translationText) translationMap.set(verseNum, translationText);
        });
        if (translationMap.size > 0) {
            verseTranslationCache[cacheKey] = translationMap;
            return translationMap;
        }
    } catch (error) {
        console.warn(`⚠️ Unable to load verse translations for ${surahId} (${normalized})`, error.message);
    }
    if (normalized !== 'en') return getVerseTranslations(surahId, 'en');
    return new Map();
}

// ================================================================
// 7. AFFICHAGE DE LA LISTE DES SOURATES
// ================================================================
function renderSurahList() {
    surahListEl.innerHTML = '';
    surahNames.forEach(s => {
        const div = document.createElement('div');
        div.className = 'surah-item';
        div.dataset.id = s.id;
        const phoneticName = getSurahPhoneticName(s.id);
        div.innerHTML = `
            <span class="surah-number">${toArabicNumber(s.id)}</span>
            <span class="surah-name-block">
                <span class="surah-name-ar">${s.ar}</span>
                <span class="surah-name-phonetic">${phoneticName}</span>
            </span>
        `;
        div.addEventListener('click', () => loadSurah(s.id));
        surahListEl.appendChild(div);
    });
}

// ================================================================
// 8. GESTION NOTES – **FONCTIONNELLE**
// ================================================================
const surahVerseCountCache = new Map();

async function getSurahVerseCount(surahId) {
    if (surahVerseCountCache.has(surahId)) return surahVerseCountCache.get(surahId);
    try {
        const res = await fetch(`${API_QURANCOM}/chapters/${surahId}`);
        if (res.ok) {
            const data = await res.json();
            const count = data.chapter.verses_count;
            surahVerseCountCache.set(surahId, count);
            return count;
        }
    } catch (e) {}
    return 114;
}

function populateFromVerseSelect(selectElement, totalVerses, selectedValue = 1) {
    if (!selectElement) return;
    selectElement.innerHTML = '';
    const count = Math.max(1, totalVerses || 1);
    for (let i = 1; i <= count; i++) {
        const opt = document.createElement('option');
        opt.value = i;
        opt.textContent = `Verse ${i}`;
        selectElement.appendChild(opt);
    }
    selectElement.value = Math.max(1, Math.min(parseInt(selectedValue, 10) || 1, count));
}

function populateToVerseSelect(selectElement, fromValue, totalVerses, selectedValue = null) {
    if (!selectElement) return;
    selectElement.innerHTML = '';
    const start = Math.max(1, parseInt(fromValue, 10) || 1);
    const count = Math.max(start, parseInt(totalVerses, 10) || start);
    for (let i = start; i <= count; i++) {
        const opt = document.createElement('option');
        opt.value = i;
        opt.textContent = `Verse ${i}`;
        selectElement.appendChild(opt);
    }
    const val = selectedValue !== null ? parseInt(selectedValue, 10) : start;
    selectElement.value = Math.max(start, Math.min(val, count));
}

function populateNoteVerseSelectors(totalVerses = currentSurahVerseCount) {
    if (!noteFromVerse || !noteToVerse) return;
    const count = Math.max(1, totalVerses || 1);
    const currentFrom = parseInt(noteFromVerse.value || '1', 10) || 1;
    const currentTo = parseInt(noteToVerse.value || '1', 10) || 1;
    const fromValue = Math.min(Math.max(currentFrom, 1), count);
    populateFromVerseSelect(noteFromVerse, count, fromValue);
    populateToVerseSelect(noteToVerse, fromValue, count, currentTo);
}

function updateNoteTargetVisibility() {
    if (!noteVerseSelects) return;
    const mode = noteTargetSelect?.value || 'surah';
    const total = currentSurahVerseCount || 114;

    if (mode === 'verse') {
        noteVerseSelects.style.display = 'flex';
        noteFromVerse.parentElement.style.display = 'flex';
        noteToVerse.parentElement.style.display = 'none';
        populateFromVerseSelect(noteFromVerse, total, noteFromVerse.value);
    } else if (mode === 'verses') {
        noteVerseSelects.style.display = 'flex';
        noteFromVerse.parentElement.style.display = 'flex';
        noteToVerse.parentElement.style.display = 'flex';
        const fromVal = parseInt(noteFromVerse.value || '1', 10) || 1;
        populateFromVerseSelect(noteFromVerse, total, fromVal);
        const newFrom = parseInt(noteFromVerse.value, 10);
        populateToVerseSelect(noteToVerse, newFrom, total, noteToVerse.value);
    } else {
        noteVerseSelects.style.display = 'none';
    }
}

noteTargetSelect?.addEventListener('change', updateNoteTargetVisibility);

noteSurahSelect?.addEventListener('change', async () => {
    const surahId = parseInt(noteSurahSelect.value, 10);
    const totalVerses = await getSurahVerseCount(surahId);
    currentSurahVerseCount = totalVerses;
    const mode = noteTargetSelect?.value || 'surah';
    if (mode === 'verses') {
        const oldFrom = parseInt(noteFromVerse.value || '1', 10);
        populateFromVerseSelect(noteFromVerse, totalVerses, oldFrom);
        const newFrom = parseInt(noteFromVerse.value, 10);
        populateToVerseSelect(noteToVerse, newFrom, totalVerses, noteToVerse.value);
    } else {
        populateNoteVerseSelectors(totalVerses);
    }
});

noteFromVerse?.addEventListener('change', () => {
    if ((noteTargetSelect?.value || 'surah') !== 'verses') return;
    const fromValue = parseInt(noteFromVerse.value || '1', 10);
    const totalVerses = currentSurahVerseCount || 114;
    populateToVerseSelect(noteToVerse, fromValue, totalVerses, noteToVerse.value);
});

noteToVerse?.addEventListener('change', () => {
    const mode = noteTargetSelect?.value || 'surah';
    if (mode !== 'verses') return;
    const fromValue = parseInt(noteFromVerse.value || '1', 10);
    const toValue = parseInt(noteToVerse.value || '1', 10);
    if (toValue < fromValue) noteToVerse.value = fromValue;
});

// ----- OUVERTURE DU PANNEAU NOTES (corrigée) -----
function openNotesPanel(preselectVerse = null, preselectSurah = currentSurahId) {
    if (!notesPanel) return;
    closeAllPanels();
    notesPanel.classList.add('open');
    notesPanel.style.left = '50%';
    notesPanel.style.top = '50%';
    notesPanel.style.transform = 'translate(-50%, -50%)';
    bringPanelToFront(notesPanel);

    populateSurahSelector(noteSurahSelect);
    const targetSurah = preselectSurah || currentSurahId || 1;
    noteSurahSelect.value = targetSurah;

    getSurahVerseCount(targetSurah).then(totalVerses => {
        currentSurahVerseCount = totalVerses;
        if (preselectVerse !== null) {
            // Mode édition rapide depuis un verset : compositeur visible
            noteTargetSelect.value = 'verse';
            updateNoteTargetVisibility();
            noteFromVerse.value = preselectVerse;
            noteToVerse.value = preselectVerse;
            notesComposer.classList.remove('hidden');
            notesList.style.display = 'none';
            noteTextInput.value = '';
            editingNoteId = null;
            noteTextInput.focus();
        } else {
            // Ouverture depuis le bouton Notes : afficher la liste, cacher le compositeur
            notesComposer.classList.add('hidden');
            notesList.style.display = '';
            editingNoteId = null;
            loadNotes(); // recharge la liste
        }
    });
}

function closeNotesPanelView() {
    if (notesPanel) notesPanel.classList.remove('open');
}

function hideComposer() {
    notesComposer.classList.add('hidden');
    notesList.style.display = '';
    editingNoteId = null;
    noteTextInput.value = '';
}

function showComposer() {
    notesComposer.classList.remove('hidden');
    notesList.style.display = 'none';
    noteTextInput.focus();
}

// ----- SAUVEGARDE DE LA NOTE (attaché une seule fois) -----
saveNoteBtn.addEventListener('click', () => {
    // Vérifier que le compositeur est bien visible
    if (notesComposer.classList.contains('hidden')) {
        return;
    }

    const text = noteTextInput.value.trim();
    if (!text) {
        showToast('Veuillez écrire une note.');
        return;
    }
    const surahId = parseInt(noteSurahSelect.value);
    const targetMode = noteTargetSelect.value;
    let start = parseInt(noteFromVerse.value);
    let end = parseInt(noteToVerse.value);
    if (targetMode === 'verse') end = start;
    if (end < start) end = start;

    const noteData = {
        id: editingNoteId || Date.now().toString(36) + Math.random().toString(36).slice(2),
        surahId,
        targetMode,
        startVerse: start,
        endVerse: end,
        text,
        createdAt: new Date().toISOString()
    };

    // Charger les notes actuelles depuis le localStorage pour éviter les conflits
    let notes = [];
    try {
        notes = JSON.parse(safeStorage.get('quran-notes') || '[]');
    } catch (e) {
        notes = [];
    }

    if (editingNoteId) {
        notes = notes.map(n => n.id === editingNoteId ? noteData : n);
    } else {
        notes.unshift(noteData);
    }

    try {
        safeStorage.set('quran-notes', JSON.stringify(notes));
        console.log('✅ Note sauvegardée :', noteData);
    } catch (e) {
        console.error('Erreur sauvegarde note', e);
        showToast('Erreur de sauvegarde.');
        return;
    }

    // Mettre à jour la variable globale et l'interface
    currentNotes = notes;
    hideComposer();
    renderNotes();
    if (notesList) notesList.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(getUiText('toastNoteSaved'));
});

cancelNoteEditBtn.addEventListener('click', hideComposer);

newNoteBtn.addEventListener('click', () => {
    populateSurahSelector(noteSurahSelect);
    noteSurahSelect.value = currentSurahId || 1;
    noteTargetSelect.value = 'surah';
    getSurahVerseCount(noteSurahSelect.value).then(total => {
        currentSurahVerseCount = total;
        updateNoteTargetVisibility();
        showComposer();
    });
});

function loadNotes() {
    try {
        currentNotes = JSON.parse(safeStorage.get('quran-notes') || '[]');
    } catch (e) {
        currentNotes = [];
    }
    renderNotes();
}

function getNoteLabel(note) {
    const surah = surahNames.find(s => s.id === note.surahId);
    const surahAr = surah ? surah.ar : `S${note.surahId}`;
    const surahPh = surah ? surah.fr : `Surah ${note.surahId}`;
    const surahName = `${surahAr} (${surahPh})`;
    if (note.targetMode === 'verse') return `${surahName} · Verse ${note.startVerse}`;
    if (note.targetMode === 'verses') return `${surahName} · Verses ${note.startVerse}–${note.endVerse}`;
    return `${surahName} · Surah`;
}

function renderNotes() {
    if (!notesList) return;
    if (!currentNotes.length) {
        notesList.innerHTML = `<div class="note-item"><div class="note-text">${getUiText('noNotes')}</div></div>`;
        return;
    }

    notesList.innerHTML = currentNotes.map(note => `
        <div class="note-item">
            <div class="note-meta">${escapeHtml(getNoteLabel(note))}</div>
            <div class="note-text">${escapeHtml(note.text)}</div>
            <div class="note-actions">
                <button class="note-jump-btn" data-note-id="${note.id}">${getUiText('jump')}</button>
                <button class="note-edit-btn" data-note-id="${note.id}">${getUiText('edit')}</button>
                <button class="note-delete-btn" data-note-id="${note.id}">${getUiText('delete')}</button>
            </div>
        </div>
    `).join('');

    notesList.querySelectorAll('.note-jump-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const note = currentNotes.find(item => item.id === btn.dataset.noteId);
            if (!note) return;
            await jumpToNote(note);
        });
    });

    notesList.querySelectorAll('.note-edit-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const note = currentNotes.find(item => item.id === btn.dataset.noteId);
            if (!note) return;
            editingNoteId = note.id;
            populateSurahSelector(noteSurahSelect);
            noteSurahSelect.value = note.surahId;
            noteTargetSelect.value = note.targetMode;
            noteTextInput.value = note.text;
            getSurahVerseCount(note.surahId).then(total => {
                currentSurahVerseCount = total;
                updateNoteTargetVisibility();
                noteFromVerse.value = note.startVerse;
                noteToVerse.value = note.endVerse;
            });
            showComposer();
        });
    });

    notesList.querySelectorAll('.note-delete-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const noteId = btn.dataset.noteId;
            currentNotes = currentNotes.filter(note => note.id !== noteId);
            try {
                safeStorage.set('quran-notes', JSON.stringify(currentNotes));
            } catch (e) {
                console.error('Erreur suppression note', e);
            }
            renderNotes();
            showToast(getUiText('toastNoteDeleted'));
        });
    });
}

async function jumpToNote(note) {
    const targetVerse = Math.min(note.startVerse || 1, currentSurahVerseCount || 1);
    if (currentSurahId !== note.surahId) await loadSurah(note.surahId);
    await new Promise(resolve => setTimeout(resolve, 100));
    const verseEl = document.querySelector(`.verse-item[data-index="${targetVerse - 1}"]`);
    if (!verseEl) return;
    verseEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    verseEl.classList.add('note-target-highlight');
    setTimeout(() => verseEl.classList.remove('note-target-highlight'), 2500);
}

loadNotes();
updateNoteTargetVisibility();

// ================================================================
// 9. GESTION SIGNETS (inchangée)
// ================================================================
function loadBookmarks() {
    try { currentBookmarks = JSON.parse(safeStorage.get('quran-bookmarks') || '[]'); } catch { currentBookmarks = []; }
}
function saveBookmarkToStorage() { safeStorage.set('quran-bookmarks', JSON.stringify(currentBookmarks)); }

function getBookmarkLabel(bookmark) {
    const surah = surahNames.find(s => s.id === bookmark.surahId);
    const surahAr = surah ? surah.ar : `S${bookmark.surahId}`;
    const surahPh = surah ? surah.fr : `Surah ${bookmark.surahId}`;
    const surahName = `${surahAr} (${surahPh})`;
    let targetDesc = '';
    if (bookmark.targetMode === 'verse') targetDesc = ` · Verse ${bookmark.startVerse}`;
    else if (bookmark.targetMode === 'verses') targetDesc = ` · Verses ${bookmark.startVerse}–${bookmark.endVerse}`;
    else targetDesc = ' · Surah';
    return surahName + targetDesc;
}

function renderBookmarksList() {
    if (!bookmarksList) return;
    if (!currentBookmarks.length) {
        bookmarksList.innerHTML = `<div class="bookmark-item"><div class="bookmark-text">${getUiText('noBookmarks')}</div></div>`;
        return;
    }

    bookmarksList.innerHTML = currentBookmarks.map(bookmark => `
        <div class="bookmark-item">
            <div class="bookmark-info">
                <div class="bookmark-meta">${escapeHtml(getBookmarkLabel(bookmark))}</div>
                ${bookmark.label ? `<div class="bookmark-label">${escapeHtml(bookmark.label)}</div>` : ''}
            </div>
            <div class="bookmark-actions">
                <button class="bookmark-jump-btn" data-bookmark-id="${bookmark.id}">${getUiText('jump')}</button>
                <button class="bookmark-edit-btn" data-bookmark-id="${bookmark.id}">${getUiText('edit')}</button>
                <button class="bookmark-delete-btn" data-bookmark-id="${bookmark.id}">${getUiText('delete')}</button>
            </div>
        </div>
    `).join('');

    bookmarksList.querySelectorAll('.bookmark-jump-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const bookmark = currentBookmarks.find(item => item.id === btn.dataset.bookmarkId);
            if (!bookmark) return;
            await jumpToBookmark(bookmark);
        });
    });

    bookmarksList.querySelectorAll('.bookmark-edit-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const bookmark = currentBookmarks.find(item => item.id === btn.dataset.bookmarkId);
            if (!bookmark) return;
            editingBookmarkId = bookmark.id;
            populateSurahSelector(bookmarkSurahSelect);
            bookmarkSurahSelect.value = bookmark.surahId;
            bookmarkTargetSelect.value = bookmark.targetMode;
            bookmarkLabelInput.value = bookmark.label || '';

            getSurahVerseCount(bookmark.surahId).then(total => {
                currentSurahVerseCount = total;
                const start = bookmark.startVerse;
                const end = bookmark.endVerse;
                updateBookmarkTargetVisibility();
                bookmarkFromVerse.value = start;
                bookmarkToVerse.value = end;
                if (bookmark.targetMode === 'verses') {
                    bookmarkFromVerse.dispatchEvent(new Event('change'));
                }
            });
            showBookmarkComposer();
        });
    });

    bookmarksList.querySelectorAll('.bookmark-delete-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const bookmarkId = btn.dataset.bookmarkId;
            currentBookmarks = currentBookmarks.filter(b => b.id !== bookmarkId);
            saveBookmarkToStorage();
            renderBookmarksList();
            updateBookmarkButtons();
            showToast(getUiText('toastBookmarkDeleted'));
        });
    });
}

async function jumpToBookmark(bookmark) {
    if (bookmark.targetMode === 'surah') {
        if (currentSurahId !== bookmark.surahId) await loadSurah(bookmark.surahId);
        mainElement.scrollTop = 0;
        return;
    }
    const targetVerse = Math.min(bookmark.startVerse || 1, currentSurahVerseCount || 1);
    if (currentSurahId !== bookmark.surahId) await loadSurah(bookmark.surahId);
    await new Promise(resolve => setTimeout(resolve, 100));
    const verseEl = document.querySelector(`.verse-item[data-index="${targetVerse - 1}"]`);
    if (!verseEl) return;
    verseEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    verseEl.classList.add('bookmark-target-highlight');
    setTimeout(() => verseEl.classList.remove('bookmark-target-highlight'), 2500);
}

function updateBookmarkButtons() {
    document.querySelectorAll('.verse-bookmark-btn').forEach(btn => {
        const verseNum = parseInt(btn.dataset.verseNum, 10);
        const isBookmarked = currentBookmarks.some(
            b => b.surahId === currentSurahId && 
                 (b.targetMode === 'surah' || 
                  (b.targetMode === 'verse' && b.startVerse === verseNum) ||
                  (b.targetMode === 'verses' && verseNum >= b.startVerse && verseNum <= b.endVerse))
        );
        btn.classList.toggle('bookmarked', isBookmarked);
    });
}

function addBookmarkFromVerse(surahId, verseNum) {
    const existing = currentBookmarks.find(b => b.surahId === surahId && b.targetMode === 'verse' && b.startVerse === verseNum);
    if (existing) {
        currentBookmarks = currentBookmarks.filter(b => b.id !== existing.id);
        saveBookmarkToStorage();
        updateBookmarkButtons();
        showToast(getUiText('toastBookmarkDeleted'));
    } else {
        currentBookmarks.unshift({
            id: Date.now().toString(36) + Math.random().toString(36).slice(2),
            surahId,
            targetMode: 'verse',
            startVerse: verseNum,
            endVerse: verseNum,
            label: '',
            createdAt: new Date().toISOString()
        });
        saveBookmarkToStorage();
        updateBookmarkButtons();
        showToast(getUiText('toastBookmarkSaved'));
    }
}

function openBookmarksPanel(preselectVerse = null, preselectSurah = currentSurahId) {
    if (!bookmarksPanel) return;
    closeAllPanels();
    bookmarksPanel.classList.add('open');
    bookmarksPanel.style.left = '50%';
    bookmarksPanel.style.top = '50%';
    bookmarksPanel.style.transform = 'translate(-50%, -50%)';
    bringPanelToFront(bookmarksPanel);
    populateSurahSelector(bookmarkSurahSelect);
    bookmarkSurahSelect.value = preselectSurah || currentSurahId || 1;
    getSurahVerseCount(bookmarkSurahSelect.value).then(totalVerses => {
        currentSurahVerseCount = totalVerses;
        if (preselectVerse) bookmarkTargetSelect.value = 'verse';
        updateBookmarkTargetVisibility();
        if (preselectVerse) {
            bookmarkFromVerse.value = preselectVerse;
            bookmarkToVerse.value = preselectVerse;
        }
    });
    hideBookmarkComposer();
    renderBookmarksList();
}

function closeBookmarksPanelView() { if (bookmarksPanel) bookmarksPanel.classList.remove('open'); }
function hideBookmarkComposer() { if (bookmarksComposer) { bookmarksComposer.classList.add('hidden'); editingBookmarkId = null; if (bookmarkLabelInput) bookmarkLabelInput.value = ''; } }
function showBookmarkComposer() { if (bookmarksComposer) bookmarksComposer.classList.remove('hidden'); }

function saveBookmark() {
    const surahId = parseInt(bookmarkSurahSelect?.value || currentSurahId || 1, 10);
    const targetMode = bookmarkTargetSelect?.value || 'surah';
    let startVerse = parseInt(bookmarkFromVerse?.value || '1', 10);
    let endVerse = parseInt(bookmarkToVerse?.value || startVerse, 10);
    if (targetMode === 'verse') endVerse = startVerse;
    if (targetMode === 'verses' && endVerse < startVerse) endVerse = startVerse;
    const label = bookmarkLabelInput.value.trim();

    const bookmarkData = {
        id: editingBookmarkId || Date.now().toString(36) + Math.random().toString(36).slice(2),
        surahId, targetMode, startVerse, endVerse, label,
        createdAt: new Date().toISOString()
    };

    const duplicate = currentBookmarks.find(b => 
        b.surahId === bookmarkData.surahId &&
        b.targetMode === bookmarkData.targetMode &&
        b.startVerse === bookmarkData.startVerse &&
        b.endVerse === bookmarkData.endVerse &&
        b.id !== bookmarkData.id
    );
    if (duplicate && !editingBookmarkId) {
        alert(getUiText('duplicateBookmark'));
        return;
    }

    if (editingBookmarkId) {
        currentBookmarks = currentBookmarks.map(b => b.id === editingBookmarkId ? bookmarkData : b);
    } else {
        currentBookmarks.unshift(bookmarkData);
    }
    saveBookmarkToStorage();
    bookmarksPanel?.classList.add('open');
    hideBookmarkComposer();
    renderBookmarksList();
    updateBookmarkButtons();
    showToast(getUiText('toastBookmarkSaved'));
}

function populateBookmarkVerseSelectors(totalVerses) {
    if (!bookmarkFromVerse || !bookmarkToVerse) return;
    const count = Math.max(1, totalVerses || 1);
    const currentFrom = parseInt(bookmarkFromVerse.value || '1', 10) || 1;
    const currentTo = parseInt(bookmarkToVerse.value || '1', 10) || 1;
    const fromValue = Math.min(Math.max(currentFrom, 1), count);
    populateFromVerseSelect(bookmarkFromVerse, count, fromValue);
    populateToVerseSelect(bookmarkToVerse, fromValue, count, currentTo);
}

function updateBookmarkTargetVisibility() {
    if (!bookmarkVerseSelects) return;
    const mode = bookmarkTargetSelect?.value || 'surah';
    const total = currentSurahVerseCount || 114;
    if (mode === 'verse') {
        bookmarkVerseSelects.style.display = 'flex';
        bookmarkFromVerse.parentElement.style.display = 'flex';
        bookmarkToVerse.parentElement.style.display = 'none';
        populateFromVerseSelect(bookmarkFromVerse, total, bookmarkFromVerse.value);
    } else if (mode === 'verses') {
        bookmarkVerseSelects.style.display = 'flex';
        bookmarkFromVerse.parentElement.style.display = 'flex';
        bookmarkToVerse.parentElement.style.display = 'flex';
        const fromVal = parseInt(bookmarkFromVerse.value || '1', 10) || 1;
        populateFromVerseSelect(bookmarkFromVerse, total, fromVal);
        const newFrom = parseInt(bookmarkFromVerse.value, 10);
        populateToVerseSelect(bookmarkToVerse, newFrom, total, bookmarkToVerse.value);
    } else {
        bookmarkVerseSelects.style.display = 'none';
    }
}

bookmarkTargetSelect?.addEventListener('change', updateBookmarkTargetVisibility);
bookmarkSurahSelect?.addEventListener('change', async () => {
    const surahId = parseInt(bookmarkSurahSelect.value, 10);
    const totalVerses = await getSurahVerseCount(surahId);
    currentSurahVerseCount = totalVerses;
    const mode = bookmarkTargetSelect?.value || 'surah';
    if (mode === 'verses') {
        const oldFrom = parseInt(bookmarkFromVerse.value || '1', 10);
        populateFromVerseSelect(bookmarkFromVerse, totalVerses, oldFrom);
        const newFrom = parseInt(bookmarkFromVerse.value, 10);
        populateToVerseSelect(bookmarkToVerse, newFrom, totalVerses, bookmarkToVerse.value);
    } else {
        populateBookmarkVerseSelectors(totalVerses);
    }
});
bookmarkFromVerse?.addEventListener('change', () => {
    if ((bookmarkTargetSelect?.value || 'surah') !== 'verses') return;
    const fromValue = parseInt(bookmarkFromVerse.value || '1', 10);
    const totalVerses = currentSurahVerseCount || 114;
    populateToVerseSelect(bookmarkToVerse, fromValue, totalVerses, bookmarkToVerse.value);
});
bookmarkToVerse?.addEventListener('change', () => {
    if ((bookmarkTargetSelect?.value || 'surah') !== 'verses') return;
    const fromValue = parseInt(bookmarkFromVerse.value || '1', 10);
    const toValue = parseInt(bookmarkToVerse.value || '1', 10);
    if (toValue < fromValue) bookmarkToVerse.value = fromValue;
});

newBookmarkBtn?.addEventListener('click', () => {
    populateSurahSelector(bookmarkSurahSelect);
    bookmarkSurahSelect.value = currentSurahId || 1;
    bookmarkTargetSelect.value = 'surah';
    getSurahVerseCount(bookmarkSurahSelect.value).then(total => {
        populateBookmarkVerseSelectors(total);
        updateBookmarkTargetVisibility();
        showBookmarkComposer();
    });
});
saveBookmarkBtn?.addEventListener('click', saveBookmark);
cancelBookmarkEditBtn?.addEventListener('click', hideBookmarkComposer);
closeBookmarksPanel?.addEventListener('click', closeBookmarksPanelView);
bookmarksPanel?.addEventListener('click', (e) => { if (e.target === bookmarksPanel) closeBookmarksPanelView(); });
bookmarksToggle?.addEventListener('click', () => openBookmarksPanel());

// ================================================================
// 10. FONCTIONS AUDIO (LECTURE CONTINUE AVEC PASSAGE À LA SOURATE SUIVANTE)
// ================================================================
let currentReciterId = parseInt(safeStorage.get('quran-reciter')) || 7;
const FALLBACK_RECITERS = [7, 1, 3, 4, 5];

let audioSegmentsCache = {};
let audioFilesMap = {};
let currentSurahId = null;
let continuousActive = false;
let stopRequested = false;
let activeAudio = null;
let activeVerseElement = null;
let activeTimer = null;
let nextVerseIndexToPlay = 0;

const reciterSelect = document.getElementById('reciterSelect');
if (reciterSelect) {
    reciterSelect.value = currentReciterId;
    reciterSelect.addEventListener('change', (e) => {
        currentReciterId = parseInt(e.target.value, 10) || 7;
        safeStorage.set('quran-reciter', currentReciterId);
        audioSegmentsCache = {};
        audioFilesMap = {};
        const activeSurah = document.querySelector('.surah-item.active');
        const surahIdToReload = currentSurahId || (activeSurah ? parseInt(activeSurah.dataset.id, 10) : null);
        if (surahIdToReload) loadSurah(surahIdToReload);
    });
}

autoPlayBtn.addEventListener('click', toggleAutoPlay);
notesToggle?.addEventListener('click', () => openNotesPanel());
closeNotesPanel?.addEventListener('click', closeNotesPanelView);
notesPanel?.addEventListener('click', (e) => { if (e.target === notesPanel) closeNotesPanelView(); });

languageSelect.addEventListener('change', async () => {
    selectedLanguageSetting = languageSelect.value;
    safeStorage.set('quran-language', selectedLanguageSetting);
    applyUiTranslations();
    chapterInfoMap = await ensureChapterMetadata(resolveLanguageCode(selectedLanguageSetting));
    renderSurahList();
    if (currentSurahId) await loadSurah(currentSurahId);
});

function fixAudioUrl(url, verseKey) {
    if (/^https?:\/\//i.test(url)) return url;
    const [s, v] = verseKey.split(':').map(Number);
    const paddedSurah = s.toString().padStart(3, '0');
    const paddedVerse = v.toString().padStart(3, '0');
    return `${EVERYAYAH_BASE}${paddedSurah}${paddedVerse}.mp3`;
}

async function fetchAudioQuranCom(surahId, reciterId) {
    const cacheKey = `qurancom-${surahId}-${reciterId}`;
    if (audioSegmentsCache[cacheKey]) return audioSegmentsCache[cacheKey];
    try {
        let allAudioFiles = [];
        let currentPage = 1;
        let totalPages = 1;
        while (currentPage <= totalPages) {
            const url = `${API_QURANCOM}/recitations/${reciterId}/by_chapter/${surahId}?word_fields=text_uthmani&per_page=50&page=${currentPage}`;
            const res = await fetch(url);
            if (!res.ok) break;
            const data = await res.json();
            if (data.audio_files && data.audio_files.length > 0) allAudioFiles = allAudioFiles.concat(data.audio_files);
            if (data.pagination && data.pagination.total_pages) totalPages = data.pagination.total_pages;
            else break;
            currentPage++;
        }
        if (allAudioFiles.length > 0) {
            const files = allAudioFiles.map(af => ({ ...af, url: fixAudioUrl(af.url, af.verse_key), segments: af.segments || [] }));
            const hasSegments = files.some(af => af.segments && af.segments.length > 0);
            const result = { files, hasSegments };
            audioSegmentsCache[cacheKey] = result;
            return result;
        }
    } catch (e) { console.warn(`⚠️ Erreur Quran.com récitateur ${reciterId} : ${e.message}`); }
    return null;
}

async function fetchAudioAlquranCloud(surahId) {
    const cacheKey = `alquran-${surahId}`;
    if (audioSegmentsCache[cacheKey]) return audioSegmentsCache[cacheKey];
    try {
        const url = `${API_ALQURAN}/surah/${surahId}/ar.alafasy?words=1&word_fields=text,timestamp_from,timestamp_to`;
        const res = await fetch(url);
        if (!res.ok) return null;
        const data = await res.json();
        if (data.code === 200 && data.data && data.data.ayahs) {
            const files = data.data.ayahs.map(ayah => ({
                verse_key: `${surahId}:${ayah.number}`,
                url: ayah.audio,
                segments: ayah.words ? ayah.words.map(w => ({
                    text_uthmani: w.text,
                    timestamp_from: w.timestamp_from,
                    timestamp_to: w.timestamp_to
                })) : []
            }));
            const hasSegments = files.some(f => f.segments.length > 0);
            const result = { files, hasSegments };
            audioSegmentsCache[cacheKey] = result;
            return result;
        }
    } catch (e) { console.warn(`⚠️ Erreur AlQuran.cloud : ${e.message}`); }
    return null;
}

async function fetchAudioEveryAyah(surahId, versesCount) {
    const cacheKey = `everyayah-${surahId}`;
    if (audioSegmentsCache[cacheKey]) return audioSegmentsCache[cacheKey];
    const files = [];
    for (let i = 1; i <= versesCount; i++) {
        const verseKey = `${surahId}:${i}`;
        const paddedSurah = surahId.toString().padStart(3, '0');
        const paddedVerse = i.toString().padStart(3, '0');
        files.push({ verse_key: verseKey, url: `${EVERYAYAH_BASE}${paddedSurah}${paddedVerse}.mp3`, segments: [] });
    }
    const result = { files, hasSegments: false };
    audioSegmentsCache[cacheKey] = result;
    return result;
}

async function getAudioData(surahId, totalVerses) {
    let result = await fetchAudioQuranCom(surahId, currentReciterId);
    if (result) return result;
    for (const id of FALLBACK_RECITERS) {
        if (id === currentReciterId) continue;
        result = await fetchAudioQuranCom(surahId, id);
        if (result) return result;
    }
    result = await fetchAudioAlquranCloud(surahId);
    if (result) return result;
    return await fetchAudioEveryAyah(surahId, totalVerses);
}

// ================================================================
// FEATURES: Progress, Search, Resume, Keyboard, Copy, Tafsir
// ================================================================

// ----- Progress Bar -----
function updateReadingProgress() {
    if (!mainElement || !readingProgressBar) return;
    const scrollTop = mainElement.scrollTop;
    const scrollHeight = mainElement.scrollHeight - mainElement.clientHeight;
    const pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    readingProgressBar.style.width = pct + '%';
}

if (mainElement) {
    mainElement.addEventListener('scroll', updateReadingProgress);
}

// ----- Save / Resume Position -----
function saveLastPosition() {
    if (!currentSurahId) return;
    const verses = document.querySelectorAll('.verse-item');
    let visibleVerse = 1;
    const mainRect = mainElement.getBoundingClientRect();
    for (let i = 0; i < verses.length; i++) {
        const vRect = verses[i].getBoundingClientRect();
        if (vRect.top >= mainRect.top && vRect.top <= mainRect.top + mainRect.height * 0.5) {
            visibleVerse = i + 1;
            break;
        }
    }
    const pos = { surahId: currentSurahId, verse: visibleVerse, timestamp: Date.now() };
    safeStorage.set('quran-last-position', JSON.stringify(pos));
}

function loadLastPosition() {
    const raw = safeStorage.get('quran-last-position');
    if (!raw) return null;
    try { return JSON.parse(raw); } catch { return null; }
}

function showResumeBanner() {
    const pos = loadLastPosition();
    if (!pos || !resumeBanner || !resumeText) return;
    const surah = surahNames.find(s => s.id === pos.surahId);
    if (!surah) return;
    resumeText.textContent = `Dernière lecture: ${surah.fr} (verset ${pos.verse})`;
    resumeBanner.classList.remove('hidden');
    resumeBtn.onclick = async () => {
        await loadSurah(pos.surahId);
        setTimeout(() => {
            const el = document.querySelector(`.verse-item[data-index="${pos.verse - 1}"]`);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 300);
        resumeBanner.classList.add('hidden');
    };
    dismissResumeBtn.onclick = () => resumeBanner.classList.add('hidden');
}

// ----- Search in current surah -----
function performVerseSearch(query) {
    query = query.trim().toLowerCase();
    const verses = document.querySelectorAll('.verse-item');
    if (!query) {
        verses.forEach(v => {
            v.classList.remove('search-match', 'search-hidden');
        });
        if (clearSearchBtn) clearSearchBtn.classList.remove('visible');
        return;
    }
    if (clearSearchBtn) clearSearchBtn.classList.add('visible');
    let firstMatch = null;
    verses.forEach(v => {
        const text = v.textContent.toLowerCase();
        if (text.includes(query)) {
            v.classList.remove('search-hidden');
            v.classList.add('search-match');
            if (!firstMatch) firstMatch = v;
        } else {
            v.classList.remove('search-match');
            v.classList.add('search-hidden');
        }
    });
    if (firstMatch) {
        firstMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

if (verseSearchInput) {
    verseSearchInput.addEventListener('input', (e) => {
        performVerseSearch(e.target.value);
    });
    verseSearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            verseSearchInput.value = '';
            performVerseSearch('');
            verseSearchInput.blur();
        }
    });
}
if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
        if (verseSearchInput) verseSearchInput.value = '';
        performVerseSearch('');
    });
}

// ----- Copy Verse -----
function copyVerse(surahId, verseNum, arabicText, translationText) {
    const surah = surahNames.find(s => s.id === surahId);
    let text = '';
    const mode = copyMode || 'both';

    if (mode === 'arabic') {
        text = `${arabicText}`;
    } else if (mode === 'translation') {
        text = `${translationText || ''}`;
    } else {
        text = `${surah ? surah.ar : ''} (${surah ? surah.fr : ''}) — Verset ${verseNum}\n\n${arabicText}\n\n${translationText || ''}`;
    }

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => {
            showToast('Verset copié !');
        }).catch(() => {
            fallbackCopy(text);
        });
    } else {
        fallbackCopy(text);
    }
}

function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    ta.style.top = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
        document.execCommand('copy');
        showToast('Verset copié !');
    } catch (err) {
        showToast('Impossible de copier.');
    }
    document.body.removeChild(ta);
}

// ----- Tafsir -----
const API_UMMAH = 'https://ummahapi.com/api';

async function showTafsir(surahId, verseNum) {
    if (!tafsirPanel) {
        tafsirPanel = document.createElement('div');
        tafsirPanel.id = 'tafsirPanel';
        tafsirPanel.className = 'tafsir-panel';
        tafsirPanel.innerHTML = `
            <div class="tafsir-header" id="tafsirDragHandle">
                <span>📖 Tafsir</span>
                <button class="tafsir-close" id="tafsirCloseBtn">✕</button>
            </div>
            <div class="tafsir-body" id="tafsirBody">Chargement...</div>
            <div class="resize-handle" id="tafsirResizeHandle"></div>
        `;
        document.body.appendChild(tafsirPanel);
        document.getElementById('tafsirCloseBtn').addEventListener('click', () => {
            tafsirPanel.classList.remove('open');
        });
        makePanelDraggable(tafsirPanel, document.getElementById('tafsirDragHandle'));
        makePanelResizable(tafsirPanel, document.getElementById('tafsirResizeHandle'));
    }

    tafsirPanel.classList.add('open');
    bringPanelToFront(tafsirPanel);
    const body = document.getElementById('tafsirBody');
    body.innerHTML = '<div style="padding:20px;text-align:center;color:var(--text-color)">Chargement du tafsir...</div>';

    try {
        // Use UmmahAPI - reliable tafsir source
        const res = await fetch(`${API_UMMAH}/tafsir/ibn_kathir/surah/${surahId}/ayah/${verseNum}`);
        if (!res.ok) throw new Error('API error ' + res.status);
        const json = await res.json();
        const tafsirText = json.data?.tafsir?.text || json.tafsir?.text || null;

        if (tafsirText) {
            // Convert plain text newlines to HTML paragraphs
            let formatted = tafsirText
                .replace(/\n\n+/g, '\n\n')
                .split('\n\n')
                .map(p => p.trim())
                .filter(p => p.length > 0)
                .map(p => {
                    // Handle single newlines within a paragraph (convert to <br>)
                    const withBreaks = escapeHtml(p).replace(/\n/g, '<br>');
                    return `<p>${withBreaks}</p>`;
                })
                .join('');
            body.innerHTML = `<div style="font-size:16px;font-weight:600;margin-bottom:12px;color:var(--primary-color);border-bottom:1px solid var(--border-color);padding-bottom:8px">Sourate ${surahId}, Verset ${verseNum} — Ibn Kathir</div><div style="line-height:1.8;font-size:14px">${formatted}</div>`;
        } else {
            throw new Error('No tafsir text');
        }
    } catch (err) {
        body.innerHTML = `<div style="text-align:center;padding:20px;color:var(--text-color)"><div style="font-size:18px;margin-bottom:10px">📖</div><div style="font-weight:600;margin-bottom:8px">Sourate ${surahId}, Verset ${verseNum}</div><div>Tafsir temporairement indisponible.</div><div style="margin-top:12px;font-size:12px;opacity:0.7">Essayez sur <a href="https://tafsir.com/${surahId}/${verseNum}" target="_blank" style="color:var(--primary-color)">tafsir.com</a></div></div>`;
    }
}

// ----- Keyboard Shortcuts -----
document.addEventListener('keydown', (e) => {
    // Ignore if shortcuts disabled
    if (!shortcutsEnabled) return;
    // Ignore if typing in an input
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) return;

    switch (e.key) {
        case 'ArrowLeft':
            e.preventDefault();
            if (currentSurahId && currentSurahId > 1) loadSurah(currentSurahId - 1);
            break;
        case 'ArrowRight':
            e.preventDefault();
            if (currentSurahId && currentSurahId < 114) loadSurah(currentSurahId + 1);
            break;
        case 'ArrowUp':
            e.preventDefault();
            if (mainElement) mainElement.scrollBy({ top: -200, behavior: 'smooth' });
            break;
        case 'ArrowDown':
            e.preventDefault();
            if (mainElement) mainElement.scrollBy({ top: 200, behavior: 'smooth' });
            break;
        case ' ':
            e.preventDefault();
            toggleAutoPlay();
            break;
        case 'f':
        case 'F':
            document.body.classList.toggle('focus-mode');
            break;
        case 'n':
        case 'N':
            openNotesPanel();
            break;
        case 'b':
        case 'B':
            openBookmarksPanel();
            break;
        case 's':
        case 'S':
            if (verseSearchInput) verseSearchInput.focus();
            break;
        case 't':
        case 'T':
            isTranslationHidden = !isTranslationHidden;
            document.body.classList.toggle('hide-translations', isTranslationHidden);
            showToast(isTranslationHidden ? 'Traductions masquées' : 'Traductions affichées');
            break;
        case 'Escape':
            closeAllPanels();
            if (tafsirPanel) tafsirPanel.classList.remove('open');
            break;
    }
});

// ----- Focus mode toggle button -----
const focusToggleBtn = document.createElement('button');
focusToggleBtn.className = 'focus-toggle-btn';
focusToggleBtn.title = 'Mode focus (F)';
focusToggleBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line><polyline points="14 8 9 13 14 18"></polyline></svg>`;
focusToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('focus-mode');
});
if (settingsToggle && settingsToggle.parentNode) {
    settingsToggle.parentNode.insertBefore(focusToggleBtn, settingsToggle.nextSibling);
}

// ================================================================
// 11. CHARGEMENT D'UNE SOURATE
// ================================================================// ================================================================
// 11. CHARGEMENT D'UNE SOURATE
// ================================================================
async function loadSurah(surahId, skipStop = false) {
    if (!skipStop) {
        saveLastPosition();
        stopContinuousPlay();
    }
    document.querySelectorAll('.surah-item').forEach(el => el.classList.remove('active'));
    const active = document.querySelector(`.surah-item[data-id="${surahId}"]`);
    if (active) active.classList.add('active');
    versesContainer.innerHTML = `<div class="loading">${getUiText('loading')}</div>`;

    const surah = surahNames.find(s => s.id === surahId);
    currentLanguageCode = resolveLanguageCode(selectedLanguageSetting);
    chapterInfoMap = await ensureChapterMetadata(currentLanguageCode);
    renderSurahList();
    surahTitle.innerHTML = `<span class="surah-title-ar">${surah.ar}</span>${getSurahPhoneticName(surahId) ? `<span class="surah-title-translation">${getSurahPhoneticName(surahId)}</span>` : ''}`;
    bismillah.style.display = (surahId === 9) ? 'none' : 'block';
    applyUiTranslations();

    try {
        const arabicRes = await fetch(`${API_QURANCOM}/quran/verses/uthmani?chapter_number=${surahId}`);
        if (!arabicRes.ok) throw new Error('Erreur chargement texte arabe');
        const arabicData = await arabicRes.json();
        const verses = arabicData.verses || [];
        const totalVerses = verses.length;
        currentSurahVerseCount = totalVerses;

        const verseTranslations = await getVerseTranslations(surahId, currentLanguageCode);
        const audioData = await getAudioData(surahId, totalVerses);
        const audioFiles = audioData ? audioData.files : [];
        audioFilesMap = {};
        audioFiles.forEach(af => { audioFilesMap[af.verse_key] = af; });

        let html = `<div class="verse-container">`;
        for (let i = 0; i < verses.length; i++) {
            const v = verses[i];
            const verseNum = v.verse_number || v.number || (i + 1);
            const verseKey = `${surahId}:${verseNum}`;
            const arabicText = v.text_uthmani || v.text || '';
            const translationText = verseTranslations.get(verseNum) || '';

            let arabicHtml = '';
            const af = audioFilesMap[verseKey];
            const verseHasSegments = af && af.segments && af.segments.length > 0;
            if (verseHasSegments) {
                const words = af.segments.map((seg, idx) => {
                    const from = seg.timestamp_from ? seg.timestamp_from / 1000 : 0;
                    const to = seg.timestamp_to ? seg.timestamp_to / 1000 : 0;
                    const txt = (seg.text_uthmani || '').trim();
                    return `<span class="word" data-start="${from}" data-end="${to}" data-index="${idx}">${txt}</span>`;
                });
                arabicHtml = words.join(' ');
            } else {
                arabicHtml = arabicText;
            }

            const playBtn = af && af.url
                ? `<button class="verse-play-btn" data-verse="${verseKey}" data-audio-url="${af.url}" data-has-segments="${verseHasSegments}">
                     ▶️ <span class="btn-label">${getUiText('listen')}</span>
                   </button>`
                : '';
            const noteBtn = `<button class="verse-note-btn" data-surah-id="${surahId}" data-verse-num="${verseNum}">📝</button>`;
            const bookmarkBtn = `<button class="verse-bookmark-btn" data-surah-id="${surahId}" data-verse-num="${verseNum}">🔖</button>`;
            const copyBtn = `<button class="verse-copy-btn" data-surah-id="${surahId}" data-verse-num="${verseNum}" data-arabic="${escapeHtml(arabicText)}" data-translation="${escapeHtml(translationText || '')}">📋 Copier</button>`;
            const tafsirBtn = `<button class="verse-tafsir-btn" data-surah-id="${surahId}" data-verse-num="${verseNum}">📖 Tafsir</button>`;
            const translationHtml = translationText ? `<div class="verse-translation">${escapeHtml(translationText.trim())}</div>` : '';

            html += `
                <div class="verse-item" data-verse="${verseKey}" data-index="${i}">
                    <div class="verse-arabic">
                        <span class="ayah-marker">${toArabicNumber(verseNum)}</span>
                        <span class="words-wrapper">${arabicHtml}</span>
                    </div>
                    ${translationHtml}
                    <div class="verse-actions">
                        ${playBtn}
                        ${noteBtn}
                        ${bookmarkBtn}
                        ${copyBtn}
                        ${tafsirBtn}
                    </div>
                </div>
            `;
        }
        html += `</div>`;
        versesContainer.innerHTML = html;

        currentSurahId = surahId;
        populateSurahSelector(noteSurahSelect);
        populateSurahSelector(bookmarkSurahSelect);

        if (notesPanel.classList.contains('open') && noteTargetSelect?.value === 'verses') {
            populateFromVerseSelect(noteFromVerse, totalVerses, parseInt(noteFromVerse.value) || 1);
            noteFromVerse.dispatchEvent(new Event('change'));
        } else {
            populateNoteVerseSelectors(totalVerses);
        }

        attachPlayListeners();
        attachNoteButtons();
        attachBookmarkButtons();
        attachCopyButtons();
        attachTafsirButtons();
        updateBookmarkButtons();
        applySavedSettings();
        document.getElementById('main').scrollTop = 0;
        updateReadingProgress();
        showResumeBanner();
    } catch (err) {
        console.error(err);
        versesContainer.innerHTML = `<div class="empty">${getUiText('loadingError')}</div>`;
    }
}

function populateSurahSelector(selectElement) {
    if (!selectElement) return;
    if (selectElement.options.length >= 114) return;
    const surahNamesForSelect = surahNames.map(s => `${s.id}. ${s.ar} - ${s.fr}`);
    selectElement.innerHTML = surahNamesForSelect.map((name, index) => `<option value="${index + 1}">${name}</option>`).join('');
}

// ================================================================
// 12. LECTURE CONTINUE (PASSAGE FLUIDE À LA SOURATE SUIVANTE)
// ================================================================
function attachPlayListeners() {
    document.querySelectorAll('.verse-play-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            // If this verse is currently playing, stop it
            if (this.classList.contains('playing')) {
                stopContinuousPlay();
                return;
            }
            startContinuousPlay(currentSurahId, parseInt(this.closest('.verse-item').dataset.index), this.dataset.audioUrl, this.dataset.hasSegments === 'true');
        });
    });
}

function attachNoteButtons() {
    document.querySelectorAll('.verse-note-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const verseNum = parseInt(btn.dataset.verseNum, 10);
            openNotesPanel(verseNum, currentSurahId);
        });
    });
}

function attachBookmarkButtons() {
    document.querySelectorAll('.verse-bookmark-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            addBookmarkFromVerse(parseInt(btn.dataset.surahId, 10), parseInt(btn.dataset.verseNum, 10));
        });
    });
}

function attachCopyButtons() {
    document.querySelectorAll('.verse-copy-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const surahId = parseInt(btn.dataset.surahId, 10);
            const verseNum = parseInt(btn.dataset.verseNum, 10);
            const arabic = btn.dataset.arabic || '';
            const translation = btn.dataset.translation || '';
            copyVerse(surahId, verseNum, arabic, translation);
        });
    });
}

function attachTafsirButtons() {
    document.querySelectorAll('.verse-tafsir-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const surahId = parseInt(btn.dataset.surahId, 10);
            const verseNum = parseInt(btn.dataset.verseNum, 10);
            showTafsir(surahId, verseNum);
        });
    });
}

function startContinuousPlay(surahId, startIndex, url, hasSegments) {
    stopCurrentAudio();
    continuousActive = true;
    stopRequested = false;
    nextVerseIndexToPlay = startIndex;
    updateAutoPlayButton();
    playVerseAtIndex(startIndex, url, hasSegments);
}

async function continueToNextSurah() {
    const nextSurahId = currentSurahId + 1;
    if (nextSurahId > 114) {
        stopContinuousPlay();
        return;
    }
    if (activeAudio) {
        activeAudio.pause();
        activeAudio = null;
    }
    clearHighlights(activeVerseElement);
    stopHighlightTimer();

    await loadSurah(nextSurahId, true);

    if (!continuousActive || stopRequested) return;

    const firstVerseKey = `${nextSurahId}:1`;
    const af = audioFilesMap[firstVerseKey];
    if (!af || !af.url) {
        stopContinuousPlay();
        showToast('Aucun audio disponible pour la sourate suivante.');
        return;
    }

    nextVerseIndexToPlay = 0;
    playVerseAtIndex(0, af.url, af.segments && af.segments.length > 0);
    updateAutoPlayButton();
    showToast(getUiText('nextSurah'));
}

function playVerseAtIndex(index, url, hasSegments) {
    if (activeAudio) { activeAudio.pause(); activeAudio = null; }
    clearHighlights(activeVerseElement);
    stopHighlightTimer();

    const verseItems = document.querySelectorAll('.verse-item');
    const verseEl = verseItems[index];
    if (!verseEl) { stopContinuousPlay(); return; }

    const btn = verseEl.querySelector('.verse-play-btn');
    const audio = new Audio(url);
    audio.preload = 'auto';

    audio.addEventListener('ended', () => {
        if (stopRequested || !continuousActive) { stopContinuousPlay(); return; }
        const nextIndex = index + 1;
        if (nextIndex >= verseItems.length) {
            continueToNextSurah();
            return;
        }
        const nextVerse = verseItems[nextIndex];
        const nextBtn = nextVerse.querySelector('.verse-play-btn');
        const nextUrl = nextBtn ? nextBtn.dataset.audioUrl : null;
        const nextHasSegments = nextBtn ? nextBtn.dataset.hasSegments === 'true' : false;
        if (nextUrl) {
            nextVerseIndexToPlay = nextIndex;
            playVerseAtIndex(nextIndex, nextUrl, nextHasSegments);
        } else {
            stopContinuousPlay();
        }
    });

    audio.addEventListener('error', (e) => {
        console.error('❌ Erreur lecture audio continue :', url, e);
        stopContinuousPlay();
        alert(getUiText('audioError'));
    });

    audio.play().then(() => {
        activeAudio = audio;
        activeVerseElement = verseEl;
        updateBtn(btn, true);
        if (hasSegments) startHighlight(verseEl, audio);
        // Auto-scroll to keep active verse in view
        verseEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }).catch(err => {
        console.error('La lecture a échoué', err);
        alert(getUiText('audioBlocked'));
        stopContinuousPlay();
    });
}

function stopContinuousPlay() {
    continuousActive = false;
    stopRequested = true;
    stopCurrentAudio();
    updateAutoPlayButton();
    document.querySelectorAll('.verse-play-btn').forEach(btn => updateBtn(btn, false));
}

function stopCurrentAudio() {
    if (activeAudio) { activeAudio.pause(); activeAudio = null; }
    if (activeVerseElement) {
        clearHighlights(activeVerseElement);
        const btn = activeVerseElement.querySelector('.verse-play-btn');
        if (btn) updateBtn(btn, false);
        activeVerseElement = null;
    }
    stopHighlightTimer();
}

function updateBtn(btn, playing) {
    if (!btn) return;
    btn.innerHTML = playing ? `⏹️ <span class="btn-label">${getUiText('repeat')}</span>` : `▶️ <span class="btn-label">${getUiText('listen')}</span>`;
    btn.classList.toggle('playing', playing);
}

function startHighlight(verseEl, audio) {
    stopHighlightTimer();
    const words = verseEl.querySelectorAll('.word');
    if (!words.length) return;
    activeTimer = setInterval(() => {
        const t = audio.currentTime;
        words.forEach(w => w.classList.remove('highlight'));
        for (let w of words) {
            const start = parseFloat(w.dataset.start);
            const end = parseFloat(w.dataset.end);
            if (t >= start && t <= end) { w.classList.add('highlight'); break; }
        }
    }, 50);
}

function stopHighlightTimer() { if (activeTimer) { clearInterval(activeTimer); activeTimer = null; } }
function clearHighlights(verseEl) { if (verseEl) verseEl.querySelectorAll('.word.highlight').forEach(w => w.classList.remove('highlight')); }

function toggleAutoPlay() {
    if (continuousActive) { stopContinuousPlay(); return; }
    if (!currentSurahId) {
        loadSurah(1).then(() => {
            const af = audioFilesMap['1:1'];
            if (af && af.url) startContinuousPlay(1, 0, af.url, af.segments && af.segments.length > 0);
        });
    } else {
        const af = audioFilesMap[`${currentSurahId}:1`];
        if (af && af.url) startContinuousPlay(currentSurahId, 0, af.url, af.segments && af.segments.length > 0);
        else alert(getUiText('noAudio'));
    }
}

function updateAutoPlayButton() {
    if (continuousActive) {
        autoPlayBtn.innerHTML = getUiText('stopAutoPlay');
        autoPlayBtn.classList.add('playing');
    } else {
        autoPlayBtn.innerHTML = getUiText('startAutoPlay');
        autoPlayBtn.classList.remove('playing');
    }

    const floatingAutoPlayBtn = document.querySelector('.floating-auto-play-btn');
    if (floatingAutoPlayBtn) {
        if (continuousActive) {
            floatingAutoPlayBtn.innerHTML = '⏸️';
            floatingAutoPlayBtn.classList.add('playing');
        } else {
            floatingAutoPlayBtn.innerHTML = '▶️';
            floatingAutoPlayBtn.classList.remove('playing');
        }
    }
}

function updateBold() {
    document.querySelectorAll('.verse-arabic').forEach(el => el.classList.toggle('bold', isBold));
    if (boldToggle) {
        boldToggle.textContent = isBold ? '✅ Activé' : '❌ Désactivé';
        boldToggle.classList.toggle('active', isBold);
    }
}

function updateMonospace() {
    document.querySelectorAll('.verse-arabic').forEach(el => el.classList.toggle('monospace', isMonospace));
    if (monospaceToggle) {
        monospaceToggle.textContent = isMonospace ? '✅ Activé' : '❌ Désactivé';
        monospaceToggle.classList.toggle('active', isMonospace);
    }
}

// ================================================================
// 13. PARAMÈTRES D'AFFICHAGE
// ================================================================
function applySavedSettings() {
    const size = safeStorage.get('quran-font-size');
    if (size) {
        document.querySelectorAll('.verse-arabic').forEach(el => el.style.fontSize = size + 'px');
        if (fontSizeSlider) fontSizeSlider.value = size;
        if (fontSizeValue) fontSizeValue.textContent = size + 'px';
    }
    isBold = safeStorage.get('quran-bold') === 'true';
    updateBold();

    isMonospace = safeStorage.get('quran-monospace') === 'true';
    updateMonospace();

    shortcutsEnabled = safeStorage.get('quran-shortcuts-enabled') !== 'false';
    if (shortcutsToggle) shortcutsToggle.checked = shortcutsEnabled;

    applyButtonDisplaySettings();
}

// ================================================================
// 13b. BOUTONS : AFFICHAGE & APPARENCE
// ================================================================
function applyButtonDisplaySettings() {
    const body = document.body;

    // Clear all per-button display classes
    body.classList.remove(
        'note-hide', 'note-verse-only', 'note-header-only',
        'bookmark-hide', 'bookmark-verse-only', 'bookmark-header-only',
        'autoplay-hide', 'autoplay-verse-only', 'autoplay-header-only',
        'tafsir-hide', 'tafsir-verse-only', 'tafsir-header-only',
        'copy-hide', 'copy-verse-only', 'copy-header-only'
    );

    // Apply per-button modes
    if (noteDisplayMode !== 'show') body.classList.add('note-' + noteDisplayMode);
    if (bookmarkDisplayMode !== 'show') body.classList.add('bookmark-' + bookmarkDisplayMode);
    if (autoPlayDisplayMode !== 'show') body.classList.add('autoplay-' + autoPlayDisplayMode);
    if (tafsirDisplayMode !== 'show') body.classList.add('tafsir-' + tafsirDisplayMode);
    if (copyDisplayMode !== 'show') body.classList.add('copy-' + copyDisplayMode);

    // Sync selects
    if (noteDisplayModeSelect) noteDisplayModeSelect.value = noteDisplayMode;
    if (bookmarkDisplayModeSelect) bookmarkDisplayModeSelect.value = bookmarkDisplayMode;
    if (autoPlayDisplayModeSelect) autoPlayDisplayModeSelect.value = autoPlayDisplayMode;
    if (tafsirDisplayModeSelect) tafsirDisplayModeSelect.value = tafsirDisplayMode;
    if (copyDisplayModeSelect) copyDisplayModeSelect.value = copyDisplayMode;
}

function attachButtonDisplayListeners() {
    if (noteDisplayModeSelect) {
        noteDisplayModeSelect.addEventListener('change', function() {
            noteDisplayMode = this.value;
            safeStorage.set('quran-note-display', noteDisplayMode);
            applyButtonDisplaySettings();
        });
    }
    if (bookmarkDisplayModeSelect) {
        bookmarkDisplayModeSelect.addEventListener('change', function() {
            bookmarkDisplayMode = this.value;
            safeStorage.set('quran-bookmark-display', bookmarkDisplayMode);
            applyButtonDisplaySettings();
        });
    }
    if (autoPlayDisplayModeSelect) {
        autoPlayDisplayModeSelect.addEventListener('change', function() {
            autoPlayDisplayMode = this.value;
            safeStorage.set('quran-autoplay-display', autoPlayDisplayMode);
            applyButtonDisplaySettings();
        });
    }
    if (tafsirDisplayModeSelect) {
        tafsirDisplayModeSelect.addEventListener('change', function() {
            tafsirDisplayMode = this.value;
            safeStorage.set('quran-tafsir-display', tafsirDisplayMode);
            applyButtonDisplaySettings();
        });
    }
    if (copyDisplayModeSelect) {
        copyDisplayModeSelect.addEventListener('change', function() {
            copyDisplayMode = this.value;
            safeStorage.set('quran-copy-display', copyDisplayMode);
            applyButtonDisplaySettings();
        });
    }
}
attachButtonDisplayListeners();

// ================================================================
// 14. BOUTONS FLOTTANTS
// ================================================================
// In-memory settings (primary) - localStorage is just a backup
let _floatingSettings = { autoPlay: true, notes: true, bookmarks: true, settings: true };

function loadFloatingSettings() {
    // Try to load from localStorage once at startup
    try {
        const raw = safeStorage.get('quran-floating-buttons');
        if (raw && raw !== 'null' && raw !== 'undefined') {
            const parsed = JSON.parse(raw);
            _floatingSettings = {
                autoPlay: !!parsed.autoPlay,
                notes: !!parsed.notes,
                bookmarks: !!parsed.bookmarks,
                settings: !!parsed.settings
            };
        }
    } catch(e) {
        // ignore
    }
    return _floatingSettings;
}

function saveFloatingSettings(settings) {
    _floatingSettings = {
        autoPlay: !!settings.autoPlay,
        notes: !!settings.notes,
        bookmarks: !!settings.bookmarks,
        settings: !!settings.settings
    };
    // Best-effort persistence to localStorage
    safeStorage.set('quran-floating-buttons', JSON.stringify(_floatingSettings));
}

function applyFloatingButtons() {
    const settings = _floatingSettings;

    // Sync checkboxes
    if (floatAutoPlayCheck) floatAutoPlayCheck.checked = settings.autoPlay;
    if (floatNotesCheck) floatNotesCheck.checked = settings.notes;
    if (floatBookmarksCheck) floatBookmarksCheck.checked = settings.bookmarks;
    if (floatSettingsCheck) floatSettingsCheck.checked = settings.settings;

    // Hide/show original header buttons based on floating settings + display modes
    if (autoPlayBtn) {
        const hideAutoPlay = settings.autoPlay || autoPlayDisplayMode === 'hide' || autoPlayDisplayMode === 'verse-only';
        autoPlayBtn.classList.toggle('float-hidden', hideAutoPlay);
    }
    if (notesToggle) {
        const hideNotes = settings.notes || noteDisplayMode === 'hide' || noteDisplayMode === 'verse-only';
        notesToggle.classList.toggle('float-hidden', hideNotes);
    }
    if (bookmarksToggle) {
        const hideBookmarks = settings.bookmarks || bookmarkDisplayMode === 'hide' || bookmarkDisplayMode === 'verse-only';
        bookmarksToggle.classList.toggle('float-hidden', hideBookmarks);
    }
    // Settings: hide header button when floating settings is ON
    if (settingsToggle) {
        const hideSettings = settings.settings;
        settingsToggle.classList.toggle('float-hidden', hideSettings);
    }

    // Build floating buttons
    if (!floatingContainer) {
        console.warn('[FLOAT] floatingContainer not found');
        return;
    }

    floatingContainer.innerHTML = '';

    const anyFloat = settings.autoPlay || settings.notes || settings.bookmarks || settings.settings;

    if (!anyFloat) {
        floatingContainer.classList.add('hidden');
        return;
    }

    floatingContainer.classList.remove('hidden');

    // AutoPlay floating — respect display mode
    if (settings.autoPlay && autoPlayDisplayMode !== 'hide' && autoPlayDisplayMode !== 'verse-only') {
        const btn = document.createElement('button');
        btn.className = 'floating-auto-play-btn' + (continuousActive ? ' playing' : '');
        btn.textContent = continuousActive ? '⏸️' : '▶️';
        btn.title = 'Lecture auto';
        btn.type = 'button';
        btn.onclick = function() { toggleAutoPlay(); };
        floatingContainer.appendChild(btn);
    }
    // Notes floating — respect display mode
    if (settings.notes && noteDisplayMode !== 'hide' && noteDisplayMode !== 'verse-only') {
        const btn = document.createElement('button');
        btn.className = 'floating-notes-btn';
        btn.textContent = '📝';
        btn.title = 'Notes';
        btn.type = 'button';
        btn.onclick = function() { openNotesPanel(); };
        floatingContainer.appendChild(btn);
    }
    // Bookmarks floating — respect display mode
    if (settings.bookmarks && bookmarkDisplayMode !== 'hide' && bookmarkDisplayMode !== 'verse-only') {
        const btn = document.createElement('button');
        btn.className = 'floating-bookmarks-btn';
        btn.textContent = '🔖';
        btn.title = 'Signets';
        btn.type = 'button';
        btn.onclick = function() { openBookmarksPanel(); };
        floatingContainer.appendChild(btn);
    }
    // Settings floating button ALWAYS created
    const settingsBtn = document.createElement('button');
    settingsBtn.className = 'floating-settings-btn';
    settingsBtn.textContent = '⚙️';
    settingsBtn.title = 'Paramètres';
    settingsBtn.type = 'button';
    settingsBtn.onclick = function() { if (settingsPanel) settingsPanel.classList.toggle('open'); };
    floatingContainer.appendChild(settingsBtn);
}

// Attach listeners
function attachFloatingListeners() {
    if (floatAutoPlayCheck) {
        floatAutoPlayCheck.addEventListener('change', function() {
            _floatingSettings.autoPlay = this.checked;
            saveFloatingSettings(_floatingSettings);
            applyFloatingButtons();
        });
    }
    if (floatNotesCheck) {
        floatNotesCheck.addEventListener('change', function() {
            _floatingSettings.notes = this.checked;
            saveFloatingSettings(_floatingSettings);
            applyFloatingButtons();
        });
    }
    if (floatBookmarksCheck) {
        floatBookmarksCheck.addEventListener('change', function() {
            _floatingSettings.bookmarks = this.checked;
            saveFloatingSettings(_floatingSettings);
            applyFloatingButtons();
        });
    }
    if (floatSettingsCheck) {
        floatSettingsCheck.addEventListener('change', function() {
            _floatingSettings.settings = this.checked;
            saveFloatingSettings(_floatingSettings);
            applyFloatingButtons();
        });
    }
}

attachFloatingListeners();

// Copy mode setting
if (copyModeSelect) {
    copyModeSelect.value = copyMode;
    copyModeSelect.addEventListener('change', function() {
        copyMode = this.value;
        safeStorage.set('quran-copy-mode', copyMode);
        showToast('Mode de copie: ' + (copyMode === 'arabic' ? 'Arabe' : copyMode === 'translation' ? 'Traduction' : 'Les deux'));
    });
}

// Shortcuts toggle
if (shortcutsToggle) {
    shortcutsToggle.checked = shortcutsEnabled;
    shortcutsToggle.addEventListener('change', function() {
        shortcutsEnabled = this.checked;
        safeStorage.set('quran-shortcuts-enabled', shortcutsEnabled);
        showToast(shortcutsEnabled ? 'Raccourcis clavier activés' : 'Raccourcis clavier désactivés');
    });
}
// ================================================================
// 15. TOAST
// ================================================================
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => { if (toast.parentNode) toast.remove(); }, 3000);
}

// ================================================================
// 16. DRAG & RESIZE POUR LES PANNEAUX (BRAND NEW CLEAN)
// ================================================================

(function() {
    let dragPanel = null;
    let resizePanel = null;
    let dragOffsetX = 0;
    let dragOffsetY = 0;
    let resizeStartX = 0;
    let resizeStartY = 0;
    let resizeStartW = 0;
    let resizeStartH = 0;

    document.addEventListener('mousemove', function(e) {
        if (dragPanel) {
            const maxX = window.innerWidth - dragPanel.offsetWidth;
            const maxY = window.innerHeight - dragPanel.offsetHeight;
            dragPanel.style.left = Math.max(0, Math.min(e.clientX - dragOffsetX, maxX)) + 'px';
            dragPanel.style.top = Math.max(0, Math.min(e.clientY - dragOffsetY, maxY)) + 'px';
        }
        if (resizePanel) {
            const newW = Math.min(Math.max(resizeStartW + (e.clientX - resizeStartX), 320), window.innerWidth * 0.9);
            const newH = Math.min(Math.max(resizeStartH + (e.clientY - resizeStartY), 300), window.innerHeight * 0.9);
            resizePanel.style.width = newW + 'px';
            resizePanel.style.height = newH + 'px';
        }
    });

    document.addEventListener('mouseup', function() {
        if (dragPanel) {
            dragPanel.style.cursor = '';
            dragPanel.style.userSelect = '';
            dragPanel = null;
        }
        if (resizePanel) {
            resizePanel = null;
        }
    });

    window.makePanelDraggable = function(panel, handle) {
        if (!panel || !handle) return;
        handle.addEventListener('mousedown', function(e) {
            if (e.target.closest('button')) return;
            bringPanelToFront(panel);
            const rect = panel.getBoundingClientRect();
            panel.style.left = rect.left + 'px';
            panel.style.top = rect.top + 'px';
            panel.style.transform = 'none';
            panel.style.cursor = 'grabbing';
            panel.style.userSelect = 'none';
            dragOffsetX = e.clientX - rect.left;
            dragOffsetY = e.clientY - rect.top;
            dragPanel = panel;
            e.preventDefault();
        });
    };

    window.makePanelResizable = function(panel, resizeHandle) {
        if (!panel || !resizeHandle) return;
        resizeHandle.addEventListener('mousedown', function(e) {
            e.preventDefault();
            e.stopPropagation();
            bringPanelToFront(panel);
            const rect = panel.getBoundingClientRect();
            panel.style.left = rect.left + 'px';
            panel.style.top = rect.top + 'px';
            panel.style.transform = 'none';
            resizeStartX = e.clientX;
            resizeStartY = e.clientY;
            resizeStartW = rect.width;
            resizeStartH = rect.height;
            resizePanel = panel;
        });
    };
})();

// Apply to notes and bookmarks panels (settings is done after its declaration)
makePanelDraggable(notesPanel, document.getElementById('notesDragHandle'));
makePanelResizable(notesPanel, document.getElementById('notesResizeHandle'));
makePanelDraggable(bookmarksPanel, document.getElementById('bookmarksDragHandle'));
makePanelResizable(bookmarksPanel, document.getElementById('bookmarksResizeHandle'));

// ================================================================
// 17. PARAMÈTRES : OUVERTURE / FERMETURE
// ================================================================
const settingsPanel = document.getElementById('settingsPanel');

// Apply drag/resize to settings panel (must be after declaration)
makePanelDraggable(settingsPanel, dragHandle);
makePanelResizable(settingsPanel, document.getElementById('resizeHandle'));

settingsToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    if (settingsPanel.classList.contains('open')) {
        settingsPanel.classList.remove('open');
        settingsPanel.style.transform = '';
    } else {
        closeAllPanels();
        settingsPanel.style.left = '50%';
        settingsPanel.style.top = '50%';
        settingsPanel.style.transform = 'translate(-50%, -50%)';
        settingsPanel.style.width = '480px';
        settingsPanel.style.height = 'auto';
        settingsPanel.classList.add('open');
        bringPanelToFront(settingsPanel);
    }
});

settingsCloseBtn.addEventListener('click', () => {
    settingsPanel.classList.remove('open');
});

// Settings drag/resize handled above

// ----- Écouteurs paramètres d'affichage -----
fontSizeSlider?.addEventListener('input', (e) => {
    const size = e.target.value;
    document.querySelectorAll('.verse-arabic').forEach(el => el.style.fontSize = size + 'px');
    fontSizeValue.textContent = size + 'px';
    safeStorage.set('quran-font-size', size);
});

boldToggle?.addEventListener('click', () => {
    isBold = !isBold;
    safeStorage.set('quran-bold', isBold);
    updateBold();
});

monospaceToggle?.addEventListener('click', () => {
    isMonospace = !isMonospace;
    safeStorage.set('quran-monospace', isMonospace);
    updateMonospace();
});

// ================================================================
// 18. COULEURS ET THÈMES
// ================================================================
const themeColors = {
    dark: { primaryColor:'#7cb89e', secondaryColor:'#3a5a4a', bgColor:'#1a1e26', textColor:'#e8e4dc', sidebarBg:'#222831', cardBg:'#222831', cardBorder:'#3a5a4a', hoverColor:'#2d343f' },
    light: { primaryColor:'#2a6f4c', secondaryColor:'#c7dcd0', bgColor:'#fcfaf7', textColor:'#1e2a3a', sidebarBg:'#ffffff', cardBg:'#ffffff', cardBorder:'#c7dcd0', hoverColor:'#eef6f0' },
    sepia: { primaryColor:'#8b7355', secondaryColor:'#d4c8b0', bgColor:'#f4ecd8', textColor:'#5b4637', sidebarBg:'#e8ddc8', cardBg:'#e8ddc8', cardBorder:'#b8a890', hoverColor:'#ddd0b8' },
    green: { primaryColor:'#2e7d32', secondaryColor:'#a5d6a7', bgColor:'#e8f5e9', textColor:'#1b3a1b', sidebarBg:'#c8e6c9', cardBg:'#c8e6c9', cardBorder:'#81c784', hoverColor:'#a5d6a7' },
    blue: { primaryColor:'#1565c0', secondaryColor:'#90caf9', bgColor:'#e3f2fd', textColor:'#0d2b45', sidebarBg:'#bbdefb', cardBg:'#bbdefb', cardBorder:'#64b5f6', hoverColor:'#90caf9' },
    night: { primaryColor:'#58a6ff', secondaryColor:'#30363d', bgColor:'#0d1117', textColor:'#c9d1d9', sidebarBg:'#161b22', cardBg:'#161b22', cardBorder:'#30363d', hoverColor:'#21262d' },
    gold: { primaryColor:'#b8860b', secondaryColor:'#d4a847', bgColor:'#fdf6e3', textColor:'#3d2e1e', sidebarBg:'#f5e6c8', cardBg:'#fdf6e3', cardBorder:'#d4a847', hoverColor:'#f0e0c0' },
    rose: { primaryColor:'#d81b60', secondaryColor:'#f48fb1', bgColor:'#fce4ec', textColor:'#4a1a2a', sidebarBg:'#f8bbd0', cardBg:'#fce4ec', cardBorder:'#f48fb1', hoverColor:'#f8bbd0' }
};

const colorPickers = {
    primaryColor: document.getElementById('primaryColor'), secondaryColor: document.getElementById('secondaryColor'),
    bgColor: document.getElementById('bgColor'), textColor: document.getElementById('textColor'),
    sidebarBg: document.getElementById('sidebarBg'), cardBg: document.getElementById('cardBg'),
    cardBorder: document.getElementById('cardBorder'), hoverColor: document.getElementById('hoverColor')
};
const colorTexts = {
    primaryColor: document.getElementById('primaryColorText'), secondaryColor: document.getElementById('secondaryColorText'),
    bgColor: document.getElementById('bgColorText'), textColor: document.getElementById('textColorText'),
    sidebarBg: document.getElementById('sidebarBgText'), cardBg: document.getElementById('cardBgText'),
    cardBorder: document.getElementById('cardBorderText'), hoverColor: document.getElementById('hoverColorText')
};
const colorCSSMap = {
    primaryColor: '--primary-color', secondaryColor: '--secondary-color', bgColor: '--bg-color', textColor: '--text-color',
    sidebarBg: '--sidebar-bg', cardBg: '--card-bg', cardBorder: '--card-border', hoverColor: '--hover-color'
};

function applyColorSet(colors) {
    Object.keys(colors).forEach(key => {
        if (colorPickers[key]) colorPickers[key].value = colors[key];
        if (colorTexts[key]) colorTexts[key].value = colors[key];
        if (colorCSSMap[key]) document.documentElement.style.setProperty(colorCSSMap[key], colors[key]);
    });
    safeStorage.set('quran-colors', JSON.stringify(colors));
}

function loadColorSet() {
    const saved = safeStorage.get('quran-colors');
    if (saved) { try { applyColorSet(JSON.parse(saved)); return true; } catch(e) {} }
    return false;
}

function applyTheme(name) {
    const colors = themeColors[name];
    if (!colors) return;
    applyColorSet(colors);
    safeStorage.set('quran-theme', name);
    document.querySelectorAll('.theme-btn').forEach(btn => {
        if (btn.dataset.theme) {
            btn.classList.toggle('active', btn.dataset.theme === name);
        } else if (btn.dataset.customIndex !== undefined) {
            btn.classList.remove('active');
        }
    });
}

Object.keys(colorPickers).forEach(key => {
    const picker = colorPickers[key], text = colorTexts[key];
    if (!picker || !text) return;
    picker.addEventListener('input', () => {
        text.value = picker.value;
        document.documentElement.style.setProperty(colorCSSMap[key], picker.value);
        const colors = {};
        Object.keys(colorPickers).forEach(k => colors[k] = colorPickers[k].value);
        safeStorage.set('quran-colors', JSON.stringify(colors));
        safeStorage.remove('quran-theme');
        document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
    });
    text.addEventListener('input', () => {
        if (/^#[0-9a-fA-F]{6}$/.test(text.value.trim())) {
            picker.value = text.value.trim();
            document.documentElement.style.setProperty(colorCSSMap[key], picker.value);
        }
    });
});

document.querySelectorAll('.theme-btn').forEach(btn => { btn.addEventListener('click', () => applyTheme(btn.dataset.theme)); });
document.getElementById('resetColors').addEventListener('click', () => applyTheme('dark'));

const savedTheme = safeStorage.get('quran-theme');
if (savedTheme && themeColors[savedTheme]) applyTheme(savedTheme);
else if (!loadColorSet()) applyTheme('dark');

// ----- Custom Themes -----
function loadCustomThemes() {
    try { customThemes = JSON.parse(safeStorage.get('quran-custom-themes') || '[]'); }
    catch { customThemes = []; }
}

function saveCustomThemes() { safeStorage.set('quran-custom-themes', JSON.stringify(customThemes)); }

function getCurrentCustomColors() {
    return {
        primaryColor: colorPickers.primaryColor.value,
        secondaryColor: colorPickers.secondaryColor.value,
        bgColor: colorPickers.bgColor.value,
        textColor: colorPickers.textColor.value,
        sidebarBg: colorPickers.sidebarBg.value,
        cardBg: colorPickers.cardBg.value,
        cardBorder: colorPickers.cardBorder.value,
        hoverColor: colorPickers.hoverColor.value
    };
}

function renderCustomThemesList() {
    // Render in the dedicated list below
    if (customThemesList) {
        if (customThemes.length === 0) {
            customThemesList.innerHTML = '';
        } else {
            customThemesList.innerHTML = customThemes.map((theme, index) => `
                <div class="custom-theme-item">
                    <span class="apply-custom-theme" data-index="${index}">${escapeHtml(theme.name)}</span>
                    <button class="delete-custom-theme" data-index="${index}">🗑️</button>
                </div>
            `).join('');

            customThemesList.querySelectorAll('.apply-custom-theme').forEach(span => {
                span.addEventListener('click', () => {
                    const idx = parseInt(span.dataset.index);
                    const theme = customThemes[idx];
                    if (theme) applyCustomTheme(idx);
                });
            });

            customThemesList.querySelectorAll('.delete-custom-theme').forEach(btn => {
                btn.addEventListener('click', () => {
                    const idx = parseInt(btn.dataset.index);
                    deleteCustomTheme(idx);
                });
            });
        }
    }

    // Also render custom theme buttons alongside presets
    const themeButtonsContainer = document.querySelector('.theme-buttons');
    if (themeButtonsContainer) {
        themeButtonsContainer.querySelectorAll('.theme-btn[data-custom-index]').forEach(btn => btn.remove());

        customThemes.forEach((theme, index) => {
            const btn = document.createElement('button');
            btn.className = 'theme-btn custom-theme-btn';
            btn.dataset.customIndex = index;
            btn.style.background = theme.colors.cardBg || theme.colors.bgColor || '#222';
            btn.style.color = theme.colors.textColor || '#fff';
            btn.style.border = `2px solid ${theme.colors.primaryColor || '#7cb89e'}`;
            btn.innerHTML = `${escapeHtml(theme.name)} <span class="custom-theme-delete" data-index="${index}">×</span>`;
            btn.title = theme.name;

            btn.addEventListener('click', (e) => {
                if (e.target.classList.contains('custom-theme-delete')) {
                    e.stopPropagation();
                    deleteCustomTheme(parseInt(e.target.dataset.index));
                } else {
                    applyCustomTheme(index);
                }
            });

            themeButtonsContainer.appendChild(btn);
        });
    }
}

function applyCustomTheme(index) {
    const theme = customThemes[index];
    if (!theme) return;
    applyColorSet(theme.colors);
    safeStorage.remove('quran-theme');
    document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
    const btn = document.querySelector(`.theme-btn[data-custom-index="${index}"]`);
    if (btn) btn.classList.add('active');
    showToast(`Thème "${theme.name}" appliqué.`);
}

function deleteCustomTheme(index) {
    customThemes.splice(index, 1);
    saveCustomThemes();
    renderCustomThemesList();
    showToast(getUiText('customThemeDeleted'));
}

customThemeActionBtn.addEventListener('click', () => {
    if (!isCustomThemeRecording) {
        isCustomThemeRecording = true;
        customThemeActionBtn.textContent = getUiText('customThemeSave');
        customThemeActionBtn.classList.add('recording');
        customThemeName.focus();
    } else {
        const name = customThemeName.value.trim();
        if (!name) {
            showToast('Veuillez entrer un nom de thème.');
            return;
        }
        const colors = getCurrentCustomColors();
        customThemes.push({ name, colors });
        saveCustomThemes();
        renderCustomThemesList();
        customThemeName.value = '';
        isCustomThemeRecording = false;
        customThemeActionBtn.textContent = getUiText('customThemeCreate');
        customThemeActionBtn.classList.remove('recording');
        showToast(getUiText('customThemeSaved'));
    }
});

document.getElementById('resetSettings').addEventListener('click', () => {
    if (fontSizeSlider) fontSizeSlider.value = 36;
    if (fontSizeValue) fontSizeValue.textContent = '36px';
    document.querySelectorAll('.verse-arabic').forEach(el => el.style.fontSize = '36px');
    safeStorage.set('quran-font-size', 36);
    isBold = false; safeStorage.set('quran-bold', false); updateBold();
    isMonospace = false; safeStorage.set('quran-monospace', false); updateMonospace();
    applyTheme('dark');
    currentReciterId = 7; if (reciterSelect) reciterSelect.value = 7; safeStorage.set('quran-reciter', 7);
    audioSegmentsCache = {};
    const activeSurah = document.querySelector('.surah-item.active');
    if (activeSurah) loadSurah(parseInt(activeSurah.dataset.id));
    saveFloatingSettings({ autoPlay: false, notes: false, bookmarks: false, settings: false });
    applyFloatingButtons();
    // Reset display modes
    noteDisplayMode = 'show'; safeStorage.set('quran-note-display', 'show');
    bookmarkDisplayMode = 'show'; safeStorage.set('quran-bookmark-display', 'show');
    autoPlayDisplayMode = 'show'; safeStorage.set('quran-autoplay-display', 'show');
    tafsirDisplayMode = 'show'; safeStorage.set('quran-tafsir-display', 'show');
    copyDisplayMode = 'show'; safeStorage.set('quran-copy-display', 'show');
    applyButtonDisplaySettings();
});

// ================================================================
// 19. DÉMARRAGE
// ================================================================
try {
    loadBookmarks();
    loadCustomThemes();
    renderCustomThemesList();
    loadFloatingSettings();
    applyFloatingButtons();
    applyButtonDisplaySettings();
    console.log('[INIT] Floating buttons active:', _floatingSettings);
    applyUiTranslations();
    loadSurah(1);
    console.log('✅ Al-Quran Pro – Démarrage réussi.');
} catch (err) {
    console.error('❌ Erreur critique au démarrage:', err);
    const vc = document.getElementById('versesContainer');
    if (vc) vc.innerHTML = '<div class="empty">❌ Erreur de chargement. Vérifiez la console (F12) pour les détails.</div>';
}