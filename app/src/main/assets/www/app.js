/* ==========================================
   KALAME GANJ
   Main JavaScript
   Version 3.0
   ========================================== */

"use strict";

/* ==========================================
   01. ELEMENT SELECTOR
   ========================================== */

const $ = (id) => document.getElementById(id);

const selectAll = (selector) =>
    document.querySelectorAll(selector);


/* ==========================================
   02. SAFE STORAGE
   ========================================== */

const Storage = {

    get(key, fallback) {
        try {
            const value = localStorage.getItem(key);

            return value === null
                ? fallback
                : JSON.parse(value);

        } catch (error) {
            return fallback;
        }
    },

    set(key, value) {
        try {
            localStorage.setItem(
                key,
                JSON.stringify(value)
            );

            return true;

        } catch (error) {
            console.warn("Storage unavailable:", error);
            return false;
        }
    }

};


/* ==========================================
   03. PLAYER DATA
   ========================================== */

const state = {

    coins: Math.max(
        0,
        Number(Storage.get("kg_coins", 0)) || 0
    ),

    level: Math.max(
        1,
        Number(Storage.get("kg_level", 1)) || 1
    ),

    energy: Math.max(
        0,
        Number(Storage.get("kg_energy", 5)) || 0
    ),

    playerName: Storage.get(
        "kg_player_name",
        "بازیکن"
    ),

    playerId: Storage.get(
        "kg_player_id",
        "#58321"
    ),

    completedStages: Math.max(
        0,
        Number(Storage.get("kg_completed", 0)) || 0
    ),

    music: Storage.get("kg_music", true),

    sound: Storage.get("kg_sound", true),

    darkMode: Storage.get("kg_dark", false)

};


/* ==========================================
   04. SAVE PLAYER DATA
   ========================================== */

function saveState() {

    Storage.set("kg_coins", state.coins);

    Storage.set("kg_level", state.level);

    Storage.set("kg_energy", state.energy);

    Storage.set("kg_player_name", state.playerName);

    Storage.set("kg_player_id", state.playerId);

    Storage.set(
        "kg_completed",
        state.completedStages
    );

    Storage.set("kg_music", state.music);

    Storage.set("kg_sound", state.sound);

    Storage.set("kg_dark", state.darkMode);

}


/* ==========================================
   05. NUMBER FORMAT
   ========================================== */

function formatNumber(number) {

    return Number(number || 0).toLocaleString("fa-IR");

}


/* ==========================================
   06. UPDATE PLAYER INFORMATION
   ========================================== */

function updatePlayerInfo() {

    const values = {

        coins: formatNumber(state.coins),

        level: formatNumber(state.level),

        energy: formatNumber(state.energy),

        playerName: state.playerName,

        playerId: state.playerId,

        profileName: state.playerName,

        profilePlayerId: state.playerId,

        profileCoins: formatNumber(state.coins),

        profileStages: formatNumber(
            state.completedStages
        ),

        profileLevel: "سطح " + formatNumber(state.level),

        profileWins: formatNumber(
            state.completedStages
        ),

        pageCoins: formatNumber(state.coins),

        gameCoins: formatNumber(state.coins),

        gameLevelNo: formatNumber(state.level)

    };

    Object.entries(values).forEach(([id, value]) => {

        const element = $(id);

        if (element) {
            element.textContent = value;
        }

    });

    const rank = $("playerRank");

    if (rank) {

        if (state.level >= 50) {
            rank.textContent = "استاد واژه‌ها";
        }

        else if (state.level >= 20) {
            rank.textContent = "ماجراجوی حرفه‌ای";
        }

        else if (state.level >= 5) {
            rank.textContent = "کاشف کلمات";
        }

        else {
            rank.textContent = "ماجراجوی تازه‌کار";
        }

    }

    updateProgress();

}


/* ==========================================
   07. PROGRESS BAR
   ========================================== */

function updateProgress() {

    const fill = $("progressFill");
    const text = $("progressText");

    if (!fill || !text) return;

    const progress = Math.min(
        100,
        Math.max(0, ((state.level - 1) % 10) * 10)
    );

    fill.style.width = progress + "%";

    if (state.level === 1) {
        text.textContent = "شروع سفر";
    }

    else {
        text.textContent =
            "مرحله " + formatNumber(state.level);
    }

}


/* ==========================================
   08. SCREEN MANAGER
   ========================================== */

const screens = [

    "menuScreen",

    "page",

    "gameScreen",

    "profileScreen",

    "settingsScreen",

    "notificationScreen"

];


function showScreen(screenId) {

    screens.forEach(id => {

        const element = $(id);

        if (element) {
            element.classList.add("hidden");
        }

    });

    const target = $(screenId);

    if (target) {
        target.classList.remove("hidden");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* ==========================================
   09. RETURN TO MENU
   ========================================== */

function goHome() {

    showScreen("menuScreen");

    updatePlayerInfo();

}


/* ==========================================
   10. MESSAGE SYSTEM
   ========================================== */

function showMessage(message, icon = "💎") {

    const box = $("messageBox");
    const text = $("messageText");
    const symbol = $("messageIcon");

    if (!box || !text || !symbol) {
        return;
    }

    text.textContent = message;

    symbol.textContent = icon;

    box.classList.remove("hidden");

}


function closeMessage() {

    const box = $("messageBox");

    if (box) {
        box.classList.add("hidden");
    }

}


/* ==========================================
   11. PAGE CONTENT
   ========================================== */

const pages = {

    levels: {

        title: "مراحل بازی",

        icon: "🧩",

        description:
            "اینجا مسیر ماجراجویی کلمه‌ها قرار می‌گیرد.",

        content: `
            <div class="info-card">
                <div style="font-size:42px">🗺️</div>
                <h3>مسیر گنج کلمات</h3>
                <p>
                    مرحله فعلی شما آماده ورود به بخش بازی است.
                </p>
                <p>
                    سیستم جدول و مراحل باید به موتور اصلی بازی
                    متصل شود.
                </p>
            </div>
        `

    },


    daily: {

        title: "بازی روزانه",

        icon: "🌞",

        description:
            "چالش روزانه کلمه گنج",

        content: `
            <div class="info-card">
                <div style="font-size:42px">🌞</div>
                <h3>چالش روزانه</h3>
                <p>
                    در این بخش هر روز یک چالش تازه قرار می‌گیرد.
                </p>
                <p>
                    برای فعال شدن چالش واقعی، باید سیستم
                    مراحل روزانه ساخته شود.
                </p>
            </div>
        `

    },


    master: {

        title: "استاد کلمه",

        icon: "🏆",

        description:
            "چالش‌های ویژه و دشوار",

        content: `
            <div class="info-card">
                <div style="font-size:42px">🏆</div>
                <h3>قلعه استاد کلمه</h3>
                <p>
                    اینجا محل مرحله‌های سخت و ویژه است.
                </p>
                <p>
                    چالش‌های ویژه هنوز فعال نشده‌اند.
                </p>
            </div>
        `

    },


    free: {

        title: "سکه رایگان",

        icon: "🎁",

        description:
            "روش‌های دریافت جایزه",

        content: `
            <div class="info-card">
                <div style="font-size:42px">🎁</div>
                <h3>گنجینه جایزه‌ها</h3>
                <p>
                    مأموریت‌های دریافت سکه در این بخش قرار می‌گیرند.
                </p>
                <p>
                    دعوت دوستان و دریافت جایزه به اتصال
                    سرور نیاز دارد.
                </p>
            </div>
        `

    },


    shop: {

        title: "دکان روستا",

        icon: "🛍️",

        description:
            "فروشگاه امکانات بازی",

        content: `
            <div class="info-card">
                <div style="font-size:42px">🛍️</div>
                <h3>دکان کلمه گنج</h3>
                <p>
                    راهنماها، ظاهرها و امکانات بازی
                    در این قسمت قرار می‌گیرند.
                </p>
                <p>
                    خرید واقعی هنوز فعال نشده است.
                </p>
            </div>
        `

    },


    stats: {

        title: "آمار من",

        icon: "📊",

        description:
            "گزارش پیشرفت بازیکن",

        content: ""

    },


    friends: {

        title: "دوستان",

        icon: "👥",

        description:
            "بخش دوستان بازی",

        content: `
            <div class="info-card">
                <div style="font-size:42px">👥</div>
                <h3>دوستان من</h3>
                <p>
                    سیستم دعوت دوستان در نسخه بعدی
                    به سرور متصل می‌شود.
                </p>
            </div>
        `

    },


    leaderboard: {

        title: "جدول برترین‌ها",

        icon: "🥇",

        description:
            "برترین بازیکنان",

        content: `
            <div class="info-card">
                <div style="font-size:42px">🥇</div>
                <h3>جدول قهرمانان</h3>
                <p>
                    برای نمایش رتبه واقعی بازیکنان
                    به سرور آنلاین نیاز داریم.
                </p>
            </div>
        `

    }

};


/* ==========================================
   12. OPEN PAGE
   ========================================== */

function openPage(key) {

    const page = pages[key];

    if (!page) {
        return;
    }

    const title = $("pageTitle");
    const content = $("pageContent");

    if (!title || !content) {
        return;
    }

    title.textContent = page.title;

    if (key === "stats") {

        content.innerHTML = `
            <div class="info-card">
                <div style="font-size:40px">📊</div>
                <h3>آمار بازیکن</h3>
                <p>مرحله فعلی: ${formatNumber(state.level)}</p>
                <p>موجودی سکه: ${formatNumber(state.coins)}</p>
                <p>
                    مراحل تمام‌شده:
                    ${formatNumber(state.completedStages)}
                </p>
            </div>
        `;

    }

    else {

        content.innerHTML = page.content;

    }

    showScreen("page");

}


/* ==========================================
   13. OPEN PROFILE
   ========================================== */

function openProfile() {

    updatePlayerInfo();

    showScreen("profileScreen");

}


/* ==========================================
   14. OPEN SETTINGS
   ========================================== */

function openSettings() {

    updateSettingsButtons();

    showScreen("settingsScreen");

}


/* ==========================================
   15. SETTINGS BUTTONS
   ========================================== */

function updateToggleButton(id, enabled) {

    const button = $(id);

    if (!button) return;

    button.textContent = enabled ? "روشن" : "خاموش";

    button.setAttribute(
        "aria-pressed",
        String(Boolean(enabled))
    );

}


function updateSettingsButtons() {

    updateToggleButton("musicToggle", state.music);

    updateToggleButton("soundToggle", state.sound);

    updateToggleButton("darkToggle", state.darkMode);

    document.body.classList.toggle(
        "dark-mode",
        Boolean(state.darkMode)
    );

}


function toggleSetting(setting) {

    if (!Object.prototype.hasOwnProperty.call(
        state,
        setting
    )) {
        return;
    }

    state[setting] = !state[setting];

    saveState();

    updateSettingsButtons();

}


/* ==========================================
   16. COIN SYSTEM
   ========================================== */

function addCoins(amount) {

    amount = Number(amount);

    if (!Number.isFinite(amount) || amount <= 0) {
        return false;
    }

    state.coins += Math.floor(amount);

    saveState();

    updatePlayerInfo();

    return true;

}


function spendCoins(amount) {

    amount = Number(amount);

    if (
        !Number.isFinite(amount) ||
        amount <= 0 ||
        state.coins < amount
    ) {
        showMessage(
            "سکه کافی نداری!",
            "🪙"
        );

        return false;
    }

    state.coins -= Math.floor(amount);

    saveState();

    updatePlayerInfo();

    return true;

}


/* ==========================================
   17. ENERGY SYSTEM
   ========================================== */

function useEnergy() {

    if (state.energy <= 0) {

        showMessage(
            "انرژی کافی نداری.",
            "⚡"
        );

        return false;

    }

    state.energy--;

    saveState();

    updatePlayerInfo();

    return true;

}


/* ==========================================
   18. BUILDING BUTTONS
   ========================================== */

function setupBuildings() {

    selectAll(".building[data-page]").forEach(button => {

        button.addEventListener("click", () => {

            const key = button.dataset.page;

            if (key === "profile") {
                openProfile();
                return;
            }

            openPage(key);

        });

    });

}


/* ==========================================
   19. MENU BUTTONS
   ========================================== */

function setupMenuButtons() {

    selectAll(".menu-card[data-page]").forEach(button => {

        button.addEventListener("click", () => {

            openPage(button.dataset.page);

        });

    });

}


/* ==========================================
   20. PROFILE BUTTON
   ========================================== */

function setupProfileButton() {

    const button = $("profileBtn");

    if (!button) return;

    button.addEventListener(
        "click",
        openProfile
    );

}


/* ==========================================
   21. SETTINGS BUTTON
   ========================================== */

function setupSettingsButton() {

    const button = $("settingsBtn");

    if (!button) return;

    button.addEventListener(
        "click",
        openSettings
    );

}


/* ==========================================
   22. COIN BUTTON
   ========================================== */

function setupCoinButton() {

    const button = $("coinBtn");

    if (!button) return;

    button.addEventListener("click", () => {

        openPage("free");

    });

}


/* ==========================================
   23. BACK BUTTONS
   ========================================== */

function setupBackButtons() {

    const backButtons = [

        "homeBtn",

        "gameBackBtn",

        "profileBackBtn",

        "settingsBackBtn",

        "notificationBackBtn"

    ];

    backButtons.forEach(id => {

        const button = $(id);

        if (!button) return;

        button.addEventListener(
            "click",
            goHome
        );

    });

}


/* ==========================================
   24. SETTINGS EVENTS
   ========================================== */

function setupSettingsEvents() {

    const music = $("musicToggle");

    const sound = $("soundToggle");

    const dark = $("darkToggle");

    if (music) {
        music.addEventListener(
            "click",
            () => toggleSetting("music")
        );
    }

    if (sound) {
        sound.addEventListener(
            "click",
            () => toggleSetting("sound")
        );
    }

    if (dark) {
        dark.addEventListener(
            "click",
            () => toggleSetting("darkMode")
        );
    }

}


/* ==========================================
   25. MESSAGE EVENTS
   ========================================== */

function setupMessageEvents() {

    const close = $("messageCloseBtn");

    const box = $("messageBox");

    if (close) {
        close.addEventListener(
            "click",
            closeMessage
        );
    }

    if (box) {

        box.addEventListener("click", event => {

            if (event.target === box) {
                closeMessage();
            }

        });

    }

}


/* ==========================================
   26. KEYBOARD SUPPORT
   ========================================== */

function setupKeyboard() {

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeMessage();

            goHome();

        }

    });

}


/* ==========================================
   27. NOTIFICATION SCREEN
   ========================================== */

function openNotifications() {

    showScreen("notificationScreen");

}


/* ==========================================
   28. GAME SCREEN
   ========================================== */

function openGameScreen() {

    showScreen("gameScreen");

    updatePlayerInfo();

}


/* ==========================================
   29. INITIALIZE GAME
   ========================================== */

function initializeGame() {

    updatePlayerInfo();

    updateSettingsButtons();

    setupMenuButtons();

    setupBuildings();

    setupProfileButton();

    setupSettingsButton();

    setupCoinButton();

    setupBackButtons();

    setupSettingsEvents();

    setupMessageEvents();

    setupKeyboard();

    showScreen("menuScreen");

    console.log("Kalame Ganj initialized.");

}


/* ==========================================
   30. START APPLICATION
   ========================================== */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeGame
    );

}

else {

    initializeGame();

}


/* ==========================================
   END OF KALAME GANJ
   ========================================== */
