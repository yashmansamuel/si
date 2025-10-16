// ===========================================================
// Neo Chat - Cleaned & Improved v1.0 (October 2025)
// Enhanced UI + Streamlined AGI Engine with Better Answering
// ===========================================================

// ---------------- 🌤️ Cloud Animation (Light Theme Only) ----------------
const lightCloudColors = ['rgba(255, 0, 0, 0.3)', 'rgba(0, 255, 0, 0.3)', 'rgba(0, 0, 255, 0.3)', 'rgba(255, 0, 255, 0.3)', 'rgba(255, 255, 0, 0.3)', 'rgba(0, 255, 255, 0.3)', 'rgba(255, 165, 0, 0.3)'];

function createClouds(colors) {
    document.querySelectorAll('.cloud').forEach(cloud => cloud.remove());
    for (let i = 0; i < colors.length; i++) {
        const cloud = document.createElement('div');
        cloud.className = 'cloud';
        const sizeW = Math.floor(Math.random() * 400 + 400);
        const sizeH = Math.floor(Math.random() * 250 + 300);
        const startTop = Math.random() * 90;
        const startLeft = Math.random() * 100;
        const xMove = (Math.random() * 300 - 150) + 'vw';
        const yMove = (Math.random() * 200 - 100) + 'vh';
        const duration = Math.floor(Math.random() * 40 + 40) + 's';
        cloud.style.width = sizeW + 'px';
        cloud.style.height = sizeH + 'px';
        cloud.style.top = startTop + '%';
        cloud.style.left = startLeft + '%';
        cloud.style.background = colors[i];
        cloud.style.setProperty('--x', xMove);
        cloud.style.setProperty('--y', yMove);
        cloud.style.animation = `moveCloud ${duration} linear infinite alternate`;
        document.body.appendChild(cloud);
    }
}

// ---------------- 🎨 UI Elements & Event Listeners ----------------
const toggleIcon = document.getElementById('toggleIcon');
const wideBar = document.getElementById('wideBar');
const barThin = document.getElementById('barThin');
const neoInputEl = document.getElementById('neoInput');
const chatArea = document.getElementById('chatArea');
const sendBtn = document.getElementById('sendBtn');
const welcomeSection = document.getElementById('welcomeSection');
const newChatBtn = document.getElementById('newChatBtn');
const newChatWideBtn = document.getElementById('newChatWideBtn');
const scrollBtn = document.getElementById('scrollBtn');
const scrollIconDown = document.getElementById('scrollIconDown');
const scrollIconUp = document.getElementById('scrollIconUp');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const themeToggleWideBtn = document.getElementById('themeToggleWideBtn');
const themeIcon = document.getElementById('themeIcon');
const moonPath = document.getElementById('moonPath');
const leftBars = document.getElementById('leftBars');
const mobileToggle = document.getElementById('mobileToggle');
const attachBtn = document.getElementById('attachBtn');

let isHidden = false;
let isMobileMenuOpen = false;
let currentTheme = localStorage.getItem('theme') || 'light';

// Sidebar Toggle
toggleIcon.addEventListener('click', () => {
    isHidden = !isHidden;
    wideBar.classList.toggle('hidden', isHidden);
    toggleIcon.classList.toggle('rotated', isHidden);
    barThin.classList.toggle('tooltips-visible', isHidden);
});

// Mobile Menu Toggle
mobileToggle.addEventListener('click', () => {
    isMobileMenuOpen = !isMobileMenuOpen;
    leftBars.classList.toggle('open', isMobileMenuOpen);
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'auto';
});

// Close Mobile Menu on Outside Click
document.addEventListener('click', (e) => {
    if (isMobileMenuOpen && !leftBars.contains(e.target) && !mobileToggle.contains(e.target)) {
        leftBars.classList.remove('open');
        isMobileMenuOpen = false;
        document.body.style.overflow = 'auto';
    }
});

// Theme Toggle
document.documentElement.setAttribute('data-theme', currentTheme);

function updateThemeIcon() {
    if (currentTheme === 'dark') {
        moonPath.style.display = 'block';
        themeIcon.querySelectorAll('line, circle:not([id="moonPath"])').forEach(el => el.style.opacity = '0.3');
    } else {
        moonPath.style.display = 'none';
        themeIcon.querySelectorAll('line, circle:not([id="moonPath"])').forEach(el => el.style.opacity = '1');
    }
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon();
    if (currentTheme === 'light') {
        createClouds(lightCloudColors);
    } else {
        document.querySelectorAll('.cloud').forEach(cloud => cloud.remove());
    }
}

themeToggleBtn.addEventListener('click', toggleTheme);
themeToggleWideBtn.addEventListener('click', toggleTheme);
updateThemeIcon();

// Input Auto-Grow & Direction
function autoGrow(el) {
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 192) + "px";
}

neoInputEl.addEventListener('input', autoGrow);
neoInputEl.addEventListener('click', function(e) {
    const clickX = e.offsetX;
    const midpoint = neoInputEl.clientWidth / 2;
    if (clickX < midpoint) {
        neoInputEl.style.direction = 'ltr';
        neoInputEl.style.textAlign = 'left';
    } else {
        neoInputEl.style.direction = 'rtl';
        neoInputEl.style.textAlign = 'right';
    }
});

// ---------------- 💬 Chat Functionality ----------------
const errorPhrases = [
    "Hmm, something went sideways. Try rephrasing?",
    "Signal lost in the matrix. Let's try that again.",
    "Neurons overloaded—give me a sec to reboot."
];

function addMessageToChat(message, isUser) {
    const messageEl = document.createElement('div');
    messageEl.className = isUser ? 'chat-bubble user' : 'chat-bubble neo';

    const contentEl = document.createElement('div');
    contentEl.className = 'bubble-content';
    contentEl.textContent = message; // Simplified: textContent for safety

    messageEl.appendChild(contentEl);
    chatArea.appendChild(messageEl);

    // Actions
    const actionsEl = document.createElement('div');
    actionsEl.className = 'bubble-actions ' + (isUser ? 'user-actions' : 'neo-actions');

    // Common actions
    const copyIcon = document.createElement('div');
    copyIcon.className = 'action-icon';
    copyIcon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
    copyIcon.onclick = () => copyToClipboard(contentEl.textContent);
    actionsEl.appendChild(copyIcon);

    const editIcon = document.createElement('div');
    editIcon.className = 'action-icon';
    editIcon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>';
    editIcon.onclick = () => editMessage(messageEl, message, isUser);
    actionsEl.appendChild(editIcon);

    if (!isUser) {
        const regenIcon = document.createElement('div');
        regenIcon.className = 'action-icon';
        regenIcon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12a7 7 0 1 1-7-7 7 7 0 0 1 7 7"></path><path d="M15 12V9H12"></path></svg>';
        regenIcon.onclick = () => regenerateMessage(messageEl);
        actionsEl.appendChild(regenIcon);

        const readIcon = document.createElement('div');
        readIcon.className = 'action-icon';
        readIcon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>';
        readIcon.onclick = () => readAloud(contentEl.textContent);
        actionsEl.appendChild(readIcon);
    }

    chatArea.appendChild(actionsEl);
    chatArea.scrollTop = chatArea.scrollHeight;
    welcomeSection.style.display = 'none';
    updateScrollButton();
}

function streamResponse(bubble, text) {
    bubble.textContent = '';
    let currentIndex = 0;
    const charsPerFrame = Math.floor(Math.random() * 12) + 3;
    let lastTime = 0;

    function streamAnimation(currentTime) {
        if (currentTime - lastTime < 16) {
            requestAnimationFrame(streamAnimation);
            return;
        }
        lastTime = currentTime;
        if (currentIndex < text.length) {
            const chunk = text.substring(currentIndex, currentIndex + charsPerFrame);
            bubble.textContent += chunk;
            currentIndex += chunk.length;
            chatArea.scrollTop = chatArea.scrollHeight;
            requestAnimationFrame(streamAnimation);
        } else {
            updateScrollButton();
        }
    }
    requestAnimationFrame(streamAnimation);
}

async function sendMessage() {
    const msg = neoInputEl.value.trim();
    if (!msg) return;

    addMessageToChat(msg, true);
    neoInputEl.value = "";
    autoGrow(neoInputEl);

    document.title = msg.substring(0, 50) + (msg.length > 50 ? '...' : '') + ' - Neo Chat';
    sendBtn.classList.add('loading');

    const botBubble = document.createElement('div');
    botBubble.className = 'chat-bubble neo';
    botBubble.style.display = 'flex';
    botBubble.style.justifyContent = 'center';
    botBubble.innerHTML = `<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2" /></svg>`;
    chatArea.appendChild(botBubble);
    chatArea.scrollTop = chatArea.scrollHeight;

    try {
        const response = await humanAnswer(msg);
        botBubble.style.display = 'block';
        botBubble.style.textAlign = 'left';
        streamResponse(botBubble.querySelector('.bubble-content') || botBubble, response);
    } catch (error) {
        botBubble.style.display = 'block';
        botBubble.style.textAlign = 'left';
        botBubble.textContent = errorPhrases[Math.floor(Math.random() * errorPhrases.length)];
        console.error(error);
        updateScrollButton();
    } finally {
        sendBtn.classList.remove('loading');
    }
}

function startNewChat() {
    chatArea.innerHTML = '';
    welcomeSection.style.display = 'block';
    neoInputEl.value = '';
    autoGrow(neoInputEl);
    sendBtn.classList.remove('loading');
    updateScrollButton();
    document.title = 'Neo L1.0 Ultra - Enhanced';
}

newChatBtn.addEventListener('click', startNewChat);
newChatWideBtn.addEventListener('click', startNewChat);

neoInputEl.addEventListener('keydown', function(e) {
    if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

// Attachment (Simplified)
attachBtn.addEventListener('click', () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = e => {
        const file = e.target.files[0];
        if (file) console.log('File selected:', file.name); // Placeholder for upload
    };
    input.click();
});

// Helper Functions
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => alert('Copied to clipboard!'));
}

function editMessage(bubble, originalMessage, isUser) {
    const content = bubble.querySelector('.bubble-content');
    const input = document.createElement('textarea');
    input.value = originalMessage;
    content.innerHTML = '';
    content.appendChild(input);
    input.focus();
    input.onblur = () => {
        const newMessage = input.value;
        content.textContent = newMessage;
        if (!isUser) regenerateMessage(bubble, newMessage);
    };
}

function regenerateMessage(bubble, newQuery = null) {
    const userBubble = bubble.previousElementSibling;
    const msg = newQuery || userBubble?.querySelector('.bubble-content')?.textContent;
    if (msg) {
        bubble.querySelector('.bubble-content').textContent = 'Regenerating...';
        humanAnswer(msg).then(response => {
            bubble.querySelector('.bubble-content').textContent = response;
        });
    }
}

function readAloud(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utterance);
}

// Scroll Controls
function toggleScroll() {
    const isAtTop = chatArea.scrollTop === 0;
    const isAtBottom = chatArea.scrollHeight - chatArea.scrollTop - chatArea.clientHeight < 10;

    if (isAtTop) {
        chatArea.scrollTo({ top: chatArea.scrollHeight, behavior: 'smooth' });
    } else if (isAtBottom) {
        chatArea.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        const middlePosition = chatArea.scrollHeight / 2;
        chatArea.scrollTo({ top: chatArea.scrollTop < middlePosition ? chatArea.scrollHeight : 0, behavior: 'smooth' });
    }
    setTimeout(updateScrollButton, 300);
}

function updateScrollButton() {
    if (!chatArea || chatArea.scrollHeight <= chatArea.clientHeight) {
        scrollBtn.style.display = 'none';
        return;
    }

    scrollBtn.style.display = 'flex';
    const isAtTop = chatArea.scrollTop === 0;
    const isAtBottom = chatArea.scrollHeight - chatArea.scrollTop - chatArea.clientHeight < 10;

    if (isAtTop) {
        scrollIconDown.style.display = 'block';
        scrollIconUp.style.display = 'none';
    } else if (isAtBottom) {
        scrollIconDown.style.display = 'none';
        scrollIconUp.style.display = 'block';
    } else {
        const middlePosition = chatArea.scrollHeight / 2;
        if (chatArea.scrollTop < middlePosition) {
            scrollIconDown.style.display = 'block';
            scrollIconUp.style.display = 'none';
        } else {
            scrollIconDown.style.display = 'none';
            scrollIconUp.style.display = 'block';
        }
    }
}

scrollBtn.addEventListener('click', toggleScroll);
chatArea.addEventListener('scroll', () => {
    clearTimeout(window.scrollUpdateTimeout);
    window.scrollUpdateTimeout = setTimeout(updateScrollButton, 100);
});

// Init
window.addEventListener('load', function() {
    if (currentTheme === 'light') createClouds(lightCloudColors);
    neoInputEl.focus();
    welcomeSection.style.display = 'block';
    updateScrollButton();
});

// ---------------- 🧠 NEO AGI ENGINE - Simplified & Improved ----------------
// Core: Lightweight scraping + sentiment-aware synthesis for natural responses

// Rate Limiter (Simple)
class SimpleRateLimiter {
    constructor(interval = 700) {
        this.interval = interval;
        this.last = 0;
    }
    allow() {
        const now = performance.now();
        if (now - this.last >= this.interval) {
            this.last = now;
            return true;
        }
        return false;
    }
}
const rateLimiter = new SimpleRateLimiter();

// Clean Text
const cleanText = text => {
    if (!text) return '';
    return text
        .replace(/<[^>]+>/g, '') // Remove HTML
        .replace(/\s+/g, ' ') // Normalize spaces
        .replace(/\[[^\]]*\]/g, '') // Remove citations
        .replace(/[^a-zA-Z0-9.,!?'" -]/g, '') // Keep essentials
        .trim();
};

// Sentiment Detection (Basic but Effective)
const sentimentKeywords = {
    positive: ['great', 'awesome', 'love', 'excited', 'happy', 'amazing', 'cool', 'fun', 'wonderful'],
    negative: ['bad', 'hate', 'sad', 'frustrated', 'worst', 'fail', 'angry', 'terrible', 'upset']
};

const detectSentiment = (text) => {
    const lower = text.toLowerCase();
    let score = 0;
    sentimentKeywords.positive.forEach(word => { if (lower.includes(word)) score += 1; });
    sentimentKeywords.negative.forEach(word => { if (lower.includes(word)) score -= 1; });
    return score > 0 ? 'positive' : score < 0 ? 'negative' : 'neutral';
};

// Tones, Transitions, Endings (Condensed for Variety)
const tones = {
    positive: ["I'm thrilled to dive into this!", "Sounds fun—let's explore.", "Exciting query! Here's the scoop."],
    negative: ["I get the frustration—let's sort it.", "Tough one, but we'll figure it out.", "No worries, clarifying now."],
    neutral: ["Hmm, let's unpack this.", "Interesting—diving in.", "Alright, breaking it down."]
};

const transitions = {
    positive: ["And building on that vibe,", "What's even cooler is,", "Taking it further,"],
    negative: ["One way to ease that is,", "Let's try this angle,", "To clarify,"],
    neutral: ["Shifting gears,", "Another perspective:", "Connecting this,"]
};

const endings = {
    positive: ["—wow, that's something!", "Feels good to explore this."],
    negative: ["—we'll get there together.", "One step at a time."],
    neutral: ["—what do you think?", "Something to ponder."]
};

const signOffs = {
    positive: ["—Neo, riding the positive wave!"],
    negative: ["—Neo here, we've got this."],
    neutral: ["—Neo, thinking out loud."]
};

// Query Normalization (Improved)
const normalizeQuery = query => {
    let text = query.toLowerCase().replace(/[^a-z0-9\s.,!?'-]/g, ' ').replace(/\s+/g, ' ').trim();
    // Remove fillers
    const fillers = /\b(hey|um|uh|like|so|well|ok)\b/gi;
    text = text.replace(fillers, '').trim();
    return text.charAt(0).toUpperCase() + text.slice(1);
};

// Tokenize
const tokenize = text => {
    return [...new Set(text.match(/\b[a-zA-Z]{3,}\b/g) || [])].slice(0, 10);
};

// Wikipedia Summary Fetch (With Timeout)
async function wikiSearch(token, maxLen = 300) {
    try {
        const res = await Promise.race([
            fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(token)}`),
            new Promise((_, reject) => setTimeout(() => reject('Timeout'), 5000))
        ]);
        if (!res.ok) return '';
        const data = await res.json();
        return cleanText((data.extract || '').slice(0, maxLen));
    } catch {
        return '';
    }
}

// Scrapers (Simplified, with Fallbacks - Note: CORS may require proxy in prod)
async function scrapeSource(url, selector, query, maxResults = 4) {
    if (!rateLimiter.allow()) return [];
    try {
        const res = await Promise.race([
            fetch(url + encodeURIComponent(query), { headers: { 'User-Agent': 'Neo-Chat' } }),
            new Promise((_, reject) => setTimeout(() => reject('Timeout'), 5000))
        ]);
        if (!res.ok) return [];
        const html = await res.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        return Array.from(doc.querySelectorAll(selector))
            .slice(0, maxResults)
            .map(el => cleanText(el.textContent))
            .filter(t => t.length > 30);
    } catch {
        return [];
    }
}

const duckDuckScrape = q => scrapeSource('https://html.duckduckgo.com/html/?q=', '.result__snippet', q);
const bingScrape = q => scrapeSource('https://www.bing.com/search?q=', 'li.b_algo .b_caption p', q);
const wikiScrape = async q => {
    const tokens = tokenize(q);
    const summaries = await Promise.all(tokens.slice(0, 3).map(t => wikiSearch(t)));
    return summaries.filter(s => s);
};

// Improved Synthesis (Coherent Flow, Better Grammar)
function synthesizeResponse(snippets, query, sentiment) {
    if (!snippets.length) {
        return "No solid info found—try rephrasing for better results?";
    }

    const tone = tones[sentiment][Math.floor(Math.random() * tones[sentiment].length)];
    const filtered = snippets.filter(s => s.toLowerCase().includes(tokenize(query)[0].toLowerCase())).slice(0, 5);
    let response = tone + ' ';

    filtered.forEach((snippet, i) => {
        if (i > 0) {
            const trans = transitions[sentiment][Math.floor(Math.random() * transitions[sentiment].length)];
            response += ` ${trans} `;
        }
        response += snippet.split('.')[0] + '. '; // Take first sentence for brevity
    });

    const ending = endings[sentiment][Math.floor(Math.random() * endings[sentiment].length)];
    response += ` ${ending} ${signOffs[sentiment][Math.floor(Math.random() * signOffs[sentiment].length)]}`;

    // Grammar Fix
    response = response.replace(/\s+([.,!?])/g, '$1').replace(/([.!?])\s*([A-Z])/g, '$1 $2');
    return response.trim();
}

// Main Answering Function (Streamlined)
async function humanAnswer(query) {
    const normalized = normalizeQuery(query);
    const sentiment = detectSentiment(normalized);

    const scrapes = await Promise.allSettled([
        duckDuckScrape(normalized),
        bingScrape(normalized),
        wikiScrape(normalized)
    ]);

    const snippets = scrapes
        .filter(r => r.status === 'fulfilled')
        .flatMap(r => r.value)
        .filter(Boolean);

    return synthesizeResponse(snippets, normalized, sentiment);
}

// ---------------- 🔒 Security (Optional - Remove for Dev) ----------------
/*
setInterval(() => {
    console.log('%cConsole disabled!', 'font-size: 1px');
}, 1000);
window.oncontextmenu = () => false;
document.onkeydown = e => {
    if (e.key === "F12" || (e.ctrlKey && e.shiftKey && e.key === "I")) return false;
};
*/