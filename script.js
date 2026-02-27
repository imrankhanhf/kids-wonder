// DOM Elements
const rhymesGrid = document.getElementById('rhymesGrid');
const navBtns = document.querySelectorAll('.nav-btn:not(.surprise-btn)');
const surpriseBtn = document.getElementById('surpriseBtn');

// Modal Elements
const modal = document.getElementById('playerModal');
const closeBtn = document.getElementById('closeBtn');
const playerTitle = document.getElementById('playerTitle');
const playerLyrics = document.getElementById('playerLyrics');
const videoPlayer = document.getElementById('videoPlayer');
const videoFallback = document.getElementById('videoFallback');
const effectsLayer = document.getElementById('effectsLayer');
const backToMainBtn = document.getElementById('backToMainBtn');

// Parental Lock Elements
const parentalLock = document.getElementById('parentalLock');
const appContainer = document.getElementById('app');
const mathQuestion = document.getElementById('mathQuestion');
const pinInput = document.getElementById('pinInput');
const unlockBtn = document.getElementById('unlockBtn');
const lockError = document.getElementById('lockError');

// Notification Elements
const parentPromptBtn = document.getElementById('parentPromptBtn');
const notificationArea = document.getElementById('notificationArea');

// State
let currentLang = 'en';
let isPlaying = false;
let currentTags = [];
let effectInterval;
let expectedAnswer = 0;

// Screen Time State
const screenTimeLimitMinutes = 30; // 30 minutes limit for kids
let sessionStartTime;
let timeCheckInterval;

// Initialize App
function init() {
    setupParentalLock();
    renderRhymes();
    setupEventListeners();
    startScreenTimeTracker();
}

// Parental Lock Logic
function setupParentalLock() {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    expectedAnswer = num1 + num2;
    mathQuestion.textContent = `What is ${num1} + ${num2}?`;

    unlockBtn.addEventListener('click', checkPin);
    pinInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') checkPin();
    });
}

function checkPin() {
    if (parseInt(pinInput.value) === expectedAnswer) {
        // Unlock
        parentalLock.classList.add('hidden');
        appContainer.classList.remove('hidden');
    } else {
        // Error
        lockError.style.display = 'block';
        setTimeout(() => lockError.style.display = 'none', 3000);
        pinInput.value = '';
        pinInput.focus();
    }
}

// Render Rhymes based on current language
function renderRhymes() {
    rhymesGrid.innerHTML = '';

    // Sort logic or fresh filtering can be added here
    const currentData = rhymesData[currentLang];

    currentData.forEach((rhyme, index) => {
        const delays = (index * 0.1) + 's'; // Staggered animation effect

        const card = document.createElement('div');
        card.className = 'rhyme-card';
        card.style.animationDelay = delays;

        let tagsHtml = rhyme.tags.map(tag => {
            let tagClass = tag.includes('Ethics') || tag.includes('Building') ? 'tag-char' : 'tag-edu';
            return `<span class="tag ${tagClass}">${tag}</span>`;
        }).join('');

        card.innerHTML = `
            <img src="${rhyme.image.replace(/\\/g, '/')}" alt="${rhyme.title}" class="card-icon">
            <h3 class="card-title" style="${currentLang === 'ur' ? "font-family: var(--font-ur)" : ""}">${rhyme.title}</h3>
            <div class="card-tags">
                ${tagsHtml}
            </div>
            <div class="play-badge">
                <i class="fas fa-play"></i>
            </div>
        `;

        // Trigger reflow for animation
        setTimeout(() => card.classList.add('show'), 50);

        card.addEventListener('click', () => openPlayer(rhyme));

        rhymesGrid.appendChild(card);
    });
}

// Setup Event Listeners
function setupEventListeners() {
    // Navigation
    navBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active from all
            navBtns.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            e.target.classList.add('active');
            // Update lang and re-render
            currentLang = e.target.getAttribute('data-lang');
            renderRhymes();

            showNotification(currentLang === 'en' ? 'Switched to English Rhymes! 🌟' : 'آپ نے اردو نظمیں منتخب کی ہیں! 🌟');
        });
    });

    // Surprise Button
    surpriseBtn.addEventListener('click', () => {
        const allRhymes = [...rhymesData.en, ...rhymesData.ur];
        const randomRhyme = allRhymes[Math.floor(Math.random() * allRhymes.length)];
        openPlayer(randomRhyme);
        showNotification('Magical Surprise For You! 🎁');
    });

    // Modal Close
    closeBtn.addEventListener('click', closePlayer);

    // Video Event listeners
    // Iframe doesn't have same events as video, so we just let YouTube handle it

    // Back to main button
    backToMainBtn.addEventListener('click', closePlayer);

    // Parent Prompt
    parentPromptBtn.addEventListener('click', () => {
        // In a real app, you might have a math puzzle or password
        const answer = prompt("Parents Verification: What is 5 + 7?");
        if (answer === "12") {
            alert("Welcome to Parents Area! Here you can check progress, add new rhymes (in future updates), and set screen time limits.");
        } else {
            showNotification("Oops! That's not correct. 🔒");
        }
    });
}

// Player Functions
function openPlayer(rhyme) {
    // Determine language for the lyrics
    const isUrdu = !/^[A-Za-z0-9 ]+$/.test(rhyme.title); // Simple check if it's likely urdu

    playerTitle.textContent = rhyme.title;
    playerTitle.style.fontFamily = isUrdu ? 'var(--font-ur)' : 'var(--font-heading)';

    // Store tags for effects
    currentTags = rhyme.tags;

    // Format lyrics into paragraphs
    const formattedLyrics = rhyme.lyrics.split('\n\n').map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');

    playerLyrics.innerHTML = formattedLyrics;

    if (isUrdu) {
        playerLyrics.classList.add('urdu');
    } else {
        playerLyrics.classList.remove('urdu');
    }

    // Set Video Source.
    if (rhyme.video) {
        videoPlayer.src = rhyme.video;
        videoPlayer.style.display = 'block';
        videoFallback.style.display = 'none';
    } else {
        videoPlayer.src = ""; // Clear if not found
        videoPlayer.style.display = 'none';
        videoFallback.style.display = 'flex';
    }

    modal.classList.remove('hidden');

    // Start magical effects
    startEffects();
}

function closePlayer() {
    modal.classList.add('hidden');
    stopVideo();
    effectsLayer.innerHTML = '';
}

function stopVideo() {
    videoPlayer.src = ""; // Resets the iframe and stops playback
    isPlaying = false;
    stopEffects();
}

// Toggle play removed since Youtube handles everything.

// Actual Audio Progress
function updateProgress() {
    if (videoPlayer.duration > 0) {
        const percent = (videoPlayer.currentTime / videoPlayer.duration) * 100;
        progress.style.width = percent + '%';
    }
}

function onVideoEnd() {
    isPlaying = false;
    stopEffects();
    playPauseBtn.querySelector('i').classList.replace('fa-pause', 'fa-play');
    progress.style.width = '0%';
}

// Visual Effects System
function startEffects() {
    if (effectInterval) return;

    // Map tags to emojis
    let emojis = ['✨', '🌟', '🎵']; // defaults
    if (currentTags.join(',').includes('Islamic')) emojis.push('🌙', '⭐', '💖');
    if (currentTags.join(',').includes('Astronomy')) emojis.push('🚀', '🌎', '⭐', '🌟');
    if (currentTags.join(',').includes('Ethics')) emojis.push('🤗', '🤝', '❤️', '🌸');
    if (currentTags.join(',').includes('Love')) emojis.push('💖', '🕊️', '🌹');

    effectInterval = setInterval(() => {
        const particle = document.createElement('div');
        particle.className = 'magic-particle';
        particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];

        // Randomize
        particle.style.left = Math.random() * 100 + '%';
        particle.style.fontSize = (Math.random() * 20 + 20) + 'px'; // 20px to 40px
        particle.style.animationDuration = (Math.random() * 2 + 2) + 's'; // 2s to 4s

        effectsLayer.appendChild(particle);

        // Remove after animation
        setTimeout(() => particle.remove(), 4000);
    }, 300); // New particle every 300ms
}

function stopEffects() {
    clearInterval(effectInterval);
    effectInterval = null;
}

// Notification System
function showNotification(message) {
    const notif = document.createElement('div');
    notif.className = 'notification';
    notif.innerHTML = message;

    notificationArea.appendChild(notif);

    // Remove after 3 seconds
    setTimeout(() => {
        notif.style.animation = 'slideInRight 0.3s ease-in reverse forwards';
        setTimeout(() => notif.remove(), 300);
    }, 3000);
}

// --- Screen Time Logic ---
function startScreenTimeTracker() {
    // Record when the app opened
    sessionStartTime = new Date().getTime();

    // Check time every minute
    timeCheckInterval = setInterval(checkScreenTime, 60000);
}

function checkScreenTime() {
    const now = new Date().getTime();
    const diffMs = now - sessionStartTime;
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins >= screenTimeLimitMinutes) {
        showTimeUpModal();
    } else if (diffMins === screenTimeLimitMinutes - 5) {
        showNotification("5 minutes left for today's magic time! ⏱️");
    }
}

function showTimeUpModal() {
    // Stop any playing video
    stopVideo();
    closePlayer();

    // Hide main app, show lock with a special message
    appContainer.classList.add('hidden');
    parentalLock.classList.remove('hidden');

    mathQuestion.innerHTML = `
        <i class="fas fa-bed" style="font-size: 3rem; color: #ff6b6b; margin-bottom: 20px;"></i>
        <br>
        <span style="color: #ff6b6b">Magic Time is over for today! Good job learning!</span>
        <br>
        <span style="font-size: 1rem; color: #888;">Parents: Please close the app and give the child a break.</span>
    `;

    // Disable inputs so child can't just unlock again easily
    pinInput.style.display = 'none';
    unlockBtn.style.display = 'none';

    clearInterval(timeCheckInterval);
}

// Run app
init();
