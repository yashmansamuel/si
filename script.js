// Cloud animation
const lightCloudColors = ['rgba(255, 0, 0, 0.3)','rgba(0, 255, 0, 0.3)','rgba(0, 0, 255, 0.3)','rgba(255, 0, 255, 0.3)','rgba(255, 255, 0, 0.3)','rgba(0, 255, 255, 0.3)','rgba(255, 165, 0, 0.3)'];
const darkCloudColors = ['rgba(139, 0, 0, 0.2)','rgba(0, 139, 0, 0.2)','rgba(0, 0, 139, 0.2)','rgba(139, 0, 139, 0.2)','rgba(139, 139, 0, 0.2)','rgba(0, 139, 139, 0.2)','rgba(139, 69, 0, 0.2)'];
function createClouds(colors) {
    document.querySelectorAll('.cloud').forEach(cloud => cloud.remove());
    for(let i = 0; i < colors.length; i++){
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

// UI functionality
const toggleIcon=document.getElementById('toggleIcon');
const wideBar=document.getElementById('wideBar');
const barThin=document.getElementById('barThin');
const neoInputEl=document.getElementById('neoInput');
const chatArea=document.getElementById('chatArea');
const sendBtn=document.getElementById('sendBtn');
const welcomeSection=document.getElementById('welcomeSection');
const newChatBtn=document.getElementById('newChatBtn');
const newChatWideBtn=document.getElementById('newChatWideBtn');
const scrollBtn=document.getElementById('scrollBtn');
const scrollIconDown=document.getElementById('scrollIconDown');
const scrollIconUp=document.getElementById('scrollIconUp');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const themeToggleWideBtn = document.getElementById('themeToggleWideBtn');
const themeIcon = document.getElementById('themeIcon');
const moonPath = document.getElementById('moonPath');
const leftBars = document.getElementById('leftBars');
const mobileToggle = document.getElementById('mobileToggle');
const attachBtn = document.getElementById('attachBtn');

let isHidden=false;
let isMobileMenuOpen = false;

toggleIcon.addEventListener('click',()=>{
    isHidden=!isHidden;
    wideBar.classList.toggle('hidden',isHidden);
    toggleIcon.classList.toggle('rotated',isHidden);
    barThin.classList.toggle('tooltips-visible',isHidden);
});

// Mobile menu toggle
mobileToggle.addEventListener('click', () => {
    isMobileMenuOpen = !isMobileMenuOpen;
    leftBars.classList.toggle('open', isMobileMenuOpen);
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'auto';
});

// Close mobile menu on outside click
document.addEventListener('click', (e) => {
    if (isMobileMenuOpen && !leftBars.contains(e.target) && !mobileToggle.contains(e.target)) {
        leftBars.classList.remove('open');
        isMobileMenuOpen = false;
        document.body.style.overflow = 'auto';
    }
});

// Theme toggle functionality
let currentTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', currentTheme);

function updateThemeIcon() {
    if (currentTheme === 'dark') {
        moonPath.style.display = 'block';
        // Hide sun rays if needed, but here we overlay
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

// Initialize theme icon
updateThemeIcon();

function autoGrow(el){
    el.style.height="auto";
    el.style.height=Math.min(el.scrollHeight,192)+"px";
}

neoInputEl.addEventListener('click',function(e){
    const clickX=e.offsetX;
    const midpoint=neoInputEl.clientWidth/2;
    if(clickX<midpoint){
        neoInputEl.style.direction='ltr';
        neoInputEl.style.textAlign='left';
    }else{
        neoInputEl.style.direction='rtl';
        neoInputEl.style.textAlign='right';
    }
});

function addMessageToChat(message,isUser){
    const messageEl=document.createElement('div');
    messageEl.className=isUser?'chat-bubble user':'chat-bubble neo';
   
    const contentEl = document.createElement('div');
    contentEl.className = 'bubble-content';
    if (isUser) {
        contentEl.textContent = message;
    } else {
        if (message.startsWith('<div class="enhanced-answer">')) {
            contentEl.innerHTML = message;
        } else {
            contentEl.textContent = message;
        }
    }
   
    messageEl.appendChild(contentEl);
    chatArea.appendChild(messageEl);
    const actionsEl = document.createElement('div');
    actionsEl.className = 'bubble-actions ' + (isUser ? 'user-actions' : 'neo-actions');
   
    if (isUser) {
        // Copy icon
        const copyIcon = document.createElement('div');
        copyIcon.className = 'action-icon';
        copyIcon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
        copyIcon.onclick = () => copyToClipboard(contentEl.textContent);
        actionsEl.appendChild(copyIcon);
       
        // Edit icon
        const editIcon = document.createElement('div');
        editIcon.className = 'action-icon';
        editIcon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>';
        editIcon.onclick = () => editMessage(messageEl, message, true);
        actionsEl.appendChild(editIcon);
    } else {
        // Copy icon
        const copyIcon = document.createElement('div');
        copyIcon.className = 'action-icon';
        copyIcon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
        copyIcon.onclick = () => copyToClipboard(contentEl.textContent);
        actionsEl.appendChild(copyIcon);
       
        // Edit icon
        const editIcon = document.createElement('div');
        editIcon.className = 'action-icon';
        editIcon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>';
        editIcon.onclick = () => editMessage(messageEl, message, false);
        actionsEl.appendChild(editIcon);
       
        // Regenerate icon
        const regenIcon = document.createElement('div');
        regenIcon.className = 'action-icon';
        regenIcon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12a7 7 0 1 1-7-7 7 7 0 0 1 7 7"></path><path d="M15 12V9H12"></path></svg>';
        regenIcon.onclick = () => regenerateMessage(messageEl);
        actionsEl.appendChild(regenIcon);
       
        // Feedback icon
        const feedbackIcon = document.createElement('div');
        feedbackIcon.className = 'action-icon';
        feedbackIcon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>';
        feedbackIcon.onclick = () => giveFeedback(messageEl);
        actionsEl.appendChild(feedbackIcon);
       
        // Read aloud icon
        const readIcon = document.createElement('div');
        readIcon.className = 'action-icon';
        readIcon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>';
        readIcon.onclick = () => readAloud(contentEl.textContent);
        actionsEl.appendChild(readIcon);
    }
    chatArea.appendChild(actionsEl);
   
    chatArea.appendChild(messageEl);
    chatArea.scrollTop=chatArea.scrollHeight;
    welcomeSection.style.display='none';
    updateScrollButton();
}

function streamResponse(bubble,text){
    bubble.textContent='';
    bubble.innerHTML = '';
   
    let currentIndex=0;
    const charsPerFrame=Math.floor(Math.random() * 12) + 3; // Random chunk size 3-15
    let lastTime=0;
   
    function streamAnimation(currentTime){
        if(currentTime-lastTime<16){
            requestAnimationFrame(streamAnimation);
            return;
        }
        lastTime=currentTime;
        if(currentIndex<text.length){
            const chunk=text.substring(currentIndex,currentIndex+charsPerFrame);
           
            if (text.startsWith('<div class="enhanced-answer">')) {
                if (currentIndex === 0) {
                    bubble.innerHTML = text;
                    currentIndex = text.length;
                }
            } else {
                bubble.textContent+=chunk;
            }
           
            currentIndex+=chunk.length;
            chatArea.scrollTop=chatArea.scrollHeight;
            requestAnimationFrame(streamAnimation);
        }else{
            updateScrollButton();
        }
    }
    requestAnimationFrame(streamAnimation);
}

function sendMessage(){
    const msg=neoInputEl.value.trim();
    if(!msg) return;
   
    addMessageToChat(msg,true);
    neoInputEl.value="";
    autoGrow(neoInputEl);
   
    // Update browser tab title with the user's message (truncated to 50 chars)
    document.title = msg.substring(0, 50) + (msg.length > 50 ? '...' : '') + ' - Neo Chat';
   
    sendBtn.classList.add('loading');
   
    const botBubble=document.createElement('div');
    botBubble.className='chat-bubble neo';
    botBubble.style.display='flex';
    botBubble.style.justifyContent='center';
    botBubble.innerHTML=`<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2" /></svg>`;
    chatArea.appendChild(botBubble);
    chatArea.scrollTop=chatArea.scrollHeight;
   
    humanAnswer(msg).then(response=>{
        botBubble.style.display='block';
        botBubble.style.textAlign='left';
        streamResponse(botBubble,response);
    }).catch(error=>{
        botBubble.style.display='block';
        botBubble.style.textAlign='left';
        botBubble.textContent=errorPhrases[Math.floor(Math.random() * errorPhrases.length)];
        console.error(error);
        updateScrollButton();
    }).finally(()=>{
        sendBtn.classList.remove('loading');
    });
}

function startNewChat(){
    chatArea.innerHTML='';
    welcomeSection.style.display='block';
    neoInputEl.value='';
    autoGrow(neoInputEl);
    sendBtn.classList.remove('loading');
    updateScrollButton();
    // Reset browser tab title
    document.title = 'Neo L1.0 Ultra - Enhanced';
}

newChatBtn.addEventListener('click',startNewChat);
newChatWideBtn.addEventListener('click',startNewChat);

neoInputEl.addEventListener('keydown',function(e){
    if(e.key==="Enter"&&!e.shiftKey){
        e.preventDefault();
        sendMessage();
    }
});

window.addEventListener('load',function(){
    if (currentTheme === 'light') {
        createClouds(lightCloudColors);
    }
    neoInputEl.focus();
    welcomeSection.style.display='block';
    updateScrollButton();
});

function toggleScroll(){
    const chatArea=document.getElementById('chatArea');
    const isAtTop=chatArea.scrollTop===0;
    const isAtBottom=chatArea.scrollHeight-chatArea.scrollTop-chatArea.clientHeight<10;
   
    if(isAtTop){
        chatArea.scrollTo({top:chatArea.scrollHeight,behavior:'smooth'});
    }else if(isAtBottom){
        chatArea.scrollTo({top:0,behavior:'smooth'});
    }else{
        const middlePosition=chatArea.scrollHeight/2;
        if(chatArea.scrollTop<middlePosition){
            chatArea.scrollTo({top:chatArea.scrollHeight,behavior:'smooth'});
        }else{
            chatArea.scrollTo({top:0,behavior:'smooth'});
        }
    }
    setTimeout(updateScrollButton,300);
}

function updateScrollButton(){
    const chatArea=document.getElementById('chatArea');
    if(!chatArea||chatArea.scrollHeight<=chatArea.clientHeight){
        scrollBtn.style.display='none';
        return;
    }
   
    scrollBtn.style.display='flex';
    const isAtTop=chatArea.scrollTop===0;
    const isAtBottom=chatArea.scrollHeight-chatArea.scrollTop-chatArea.clientHeight<10;
   
    if(isAtTop){
        scrollIconDown.style.display='block';
        scrollIconUp.style.display='none';
    }else if(isAtBottom){
        scrollIconDown.style.display='none';
        scrollIconUp.style.display='block';
    }else{
        const middlePosition=chatArea.scrollHeight/2;
        if(chatArea.scrollTop<middlePosition){
            scrollIconDown.style.display='block';
            scrollIconUp.style.display='none';
        }else{
            scrollIconDown.style.display='none';
            scrollIconUp.style.display='block';
        }
    }
}

chatArea.addEventListener('scroll',function(){
    clearTimeout(window.scrollUpdateTimeout);
    window.scrollUpdateTimeout=setTimeout(updateScrollButton,100);
});
// Attachment button functionality
attachBtn.addEventListener('click', () => {
    // Simulate file input
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*'; // For images, or '*' for all
    input.onchange = e => {
        const file = e.target.files[0];
        if (file) {
            console.log('File selected:', file.name);
            // Handle file upload or preview here
        }
    };
    input.click();
});
// Helper functions for actions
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
        // If user, update message; if neo, perhaps regenerate
        if (!isUser) regenerateMessage(bubble, newMessage);
    };
}
function regenerateMessage(bubble) {
    const userBubble = bubble.previousElementSibling; // Assuming neo follows user
    if (userBubble && userBubble.classList.contains('user')) {
        const msg = userBubble.querySelector('.bubble-content').textContent;
        // Re-send message
        sendMessage(msg); // But this would add new, perhaps replace
        bubble.querySelector('.bubble-content').textContent = 'Regenerating...';
        humanAnswer(msg).then(response => {
            bubble.querySelector('.bubble-content').textContent = response;
        });
    }
}
function giveFeedback(bubble) {
    alert('Feedback submitted!'); // Placeholder
}
function readAloud(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utterance);
}

// ===========================================================
// 🤖 NEO INTELLIGENCE AGI ENGINE v29.6-HX²
// Quantum Optimized Core — Asynchronous, Shared, Hyperlight
// ===========================================================

// ---------------- ⚡ SMARTCACHE QL (Quantum Layer) ----------------
class SmartCache {
    constructor(max = 512, ttl = 60000) {
        this.data = new Map();
        this.queue = [];
        this.max = max;
        this.ttl = ttl;
        this.nextSweep = Date.now() + ttl;
    }

    _sweep(now = Date.now()) {
        if (now < this.nextSweep) return;
        this.nextSweep = now + this.ttl;
        const q = this.queue;
        for (let i = q.length - 1; i >= 0; i--) {
            const k = q[i], e = this.data.get(k);
            if (!e || now - e.t > this.ttl) {
                this.data.delete(k);
                q.splice(i, 1);
            }
        }
    }

    get(k) {
        const e = this.data.get(k);
        if (!e) return null;
        const d = Date.now() - e.t;
        if (d > this.ttl) {
            this.data.delete(k);
            this.queue.splice(this.queue.indexOf(k), 1);
            return null;
        }
        return e.v;
    }

    set(k, v) {
        if (this.data.size >= this.max) {
            const oldest = this.queue.shift();
            this.data.delete(oldest);
        }
        this.data.set(k, { v, t: Date.now() });
        this.queue.push(k);
    }

    has(k) {
        const e = this.data.get(k);
        return !!(e && Date.now() - e.t < this.ttl);
    }

    clear() {
        this.data.clear();
        this.queue.length = 0;
    }

    // Auto asynchronous sweep (non-blocking GC)
    async autoSweep(interval = this.ttl) {
        while (true) {
            await new Promise(r => setTimeout(r, interval));
            this._sweep();
        }
    }
}

// Instantiate shared caches
const cache = new SmartCache(500, 120000);
const nnCache = new SmartCache(200, 180000);
const levenshteinCache = new SmartCache(150, 240000);

const SCRAPE_ERROR = { results: [], success: false, error: "Scrape Failed" };

// ---------------- 🧠 MEMORY CORE ----------------
const chatMemory = [];
const MAX_MEMORY = 300;
const maintainMemory = () => {
    const excess = chatMemory.length - MAX_MEMORY;
    if (excess > 0) chatMemory.splice(0, excess);
};

// ---------------- 🔤 VOCABULARY CORE ----------------
const knownWords = new Set([
    "ai","agi","gpt","neural","network","agix","grok","elon","musk",
    "spacex","tesla","mars","rocket","nasa","starship","crypto","stock",
    "investor","money","bank","space","startup","technology","quantum",
    "robotics","superintelligence","sui","neo"
]);

const JOINED = {
    "elonmusk":"elon musk","spacexmars":"spacex mars","teslaai":"tesla ai",
    "starshiptesla":"starship tesla","neointelligence":"neo intelligence",
    "gptnetwork":"gpt network"
};

// Micro-optimized token utilities
const normalize = s => {
    let out = "";
    for (let i = 0; i < s.length; i++) {
        const c = s.charCodeAt(i);
        out += c >= 65 && c <= 90 ? String.fromCharCode(c + 32) : s[i];
    }
    return out.trim();
};

const joinTokens = arr => {
    for (let i = 0; i < arr.length; i++) {
        const lower = arr[i].toLowerCase();
        if (JOINED[lower]) arr[i] = JOINED[lower];
    }
    return arr;
};

const categorize = token => {
    const n = normalize(token);
    return knownWords.has(n) ? "known" : (JOINED[n] ? "compound" : "unknown");
};

// ---------------- ⚙️ ADAPTIVE ENGINE ----------------
const autoExpandVocab = word => {
    const n = normalize(word);
    if (n.length > 2 && !knownWords.has(n)) knownWords.add(n);
    if (knownWords.size > 1500) console.debug("🧩 Vocabulary auto-prune queued.");
};

const autoImprove = () => maintainMemory();

// ---------------- 🧬 SELF-SYNC (Optional Thread) ----------------
(async () => {
    // Background cleaning loop — low cost async cycle
    await Promise.all([
        cache.autoSweep(120000),
        nnCache.autoSweep(180000),
        levenshteinCache.autoSweep(240000)
    ]);
})();

// ---------------- ⚡ Adaptive Rate Limiter (v4.0-HX³) ----------------
class RateLimiter {
    constructor(base = 700, step = 25, min = 250, max = 1800) {
        this.base = base;
        this.step = step;
        this.min = min;
        this.max = max;
        this.interval = base;
        this.last = 0;
    }

    allow(now = performance.now()) {
        const delta = now - this.last;
        if (delta >= this.interval) {
            this.last = now;
            // adaptive down-tuning: reward stable flow
            this.interval = Math.max(this.min, this.interval - this.step);
            return true;
        } else {
            // adaptive up-tuning: slow bursts
            this.interval = Math.min(this.max, this.interval + this.step);
            return false;
        }
    }

    reset(newInterval = this.base) {
        this.interval = newInterval;
        this.last = 0;
    }

    get delay() {
        // time left until next allowed slot
        return Math.max(0, this.interval - (performance.now() - this.last));
    }
}

// single default limiter
const rateLimiter = new RateLimiter();

// optional multi-channel pool (if you need several independent rates)
const RatePool = new Map();
const getLimiter = (id, cfg) => {
    if (!RatePool.has(id)) RatePool.set(id, new RateLimiter(...(cfg || [])));
    return RatePool.get(id);
};

// ===========================================================
// 🤖 NEO INTELLIGENCE AGI ENGINE v29.7-HXL
// Core NLP Utilities — Quantum Optimized (Ultra Lightweight)
// ===========================================================

// ---------------- 🧩 Text Normalization ----------------
const normalizeText = (txt) => {
    let out = "";
    let lastWasSpace = false;
    for (let i = 0; i < txt.length; i++) {
        const c = txt[i];
        if (c === " " || c === "\n" || c === "\t") {
            if (!lastWasSpace) out += " ";
            lastWasSpace = true;
        } else {
            const code = txt.charCodeAt(i);
            out += (code >= 65 && code <= 90) ? String.fromCharCode(code + 32) : c;
            lastWasSpace = false;
        }
    }
    return out.trim();
};

// ---------------- 🔤 Tokenizer + Corrector ----------------
const pretokenizeSplitter = (text) => {
    let t = normalizeText(text);
    for (const key in JOINED) {
        if (t.includes(key)) t = t.replaceAll(key, JOINED[key]);
    }
    return t;
};

const tokenizeAndCorrect = (text, maxCombo = 4) => {
    const words = pretokenizeSplitter(text).split(" ");
    const tokens = [];
    const n = words.length;

    for (let i = 0; i < n; i++) {
        const base = correctSpelling(words[i]);
        tokens.push(base);
        for (let s = 2; s <= Math.min(maxCombo, n - i); s++) {
            let combo = words.slice(i, i + s).join("");
            tokens.push(combo);
        }
    }
    return tokens;
};

// ---------------- 🧠 Fast Levenshtein ----------------
const levenshtein = (a, b) => {
    const key = a < b ? `${a}:${b}` : `${b}:${a}`;
    const cached = levenshteinCache.get(key);
    if (cached !== null) return cached;

    const al = a.length, bl = b.length;
    if (!al) return bl;
    if (!bl) return al;

    const dp = new Array(bl + 1);
    for (let j = 0; j <= bl; j++) dp[j] = j;

    for (let i = 1; i <= al; i++) {
        let prev = dp[0];
        dp[0] = i;
        const ai = a.charCodeAt(i - 1);
        for (let j = 1; j <= bl; j++) {
            const temp = dp[j];
            const cost = ai === b.charCodeAt(j - 1) ? 0 : 1;
            dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
            prev = temp;
        }
    }

    const dist = dp[bl];
    levenshteinCache.set(key, dist);
    return dist;
};

// ---------------- 🧩 Spelling Correction ----------------
const correctSpelling = (word) => {
    word = word.toLowerCase();
    if (knownWords.has(word)) return word;

    const THRESHOLD = 0.35;
    let best = word, bestNorm = 1e9;

    knownWords.forEach(w => {
        const d = levenshtein(word, w);
        const norm = d / Math.max(word.length, w.length);
        if (norm < bestNorm && norm <= THRESHOLD) {
            best = w;
            bestNorm = norm;
        }
    });
    return best;
};

// ---------------- 🔢 Contextual Embedding ----------------
const contextualEmbed = (text, weights = {}, size = 128) => {
    const vec = new Float32Array(size);
    const toks = tokenizeAndCorrect(text);

    for (let i = 0; i < toks.length; i++) {
        const t = toks[i], weight = weights[t] || 1;
        const len = t.length;
        for (let j = 0; j < size; j++) {
            vec[j] += (t.charCodeAt(j % len) * weight);
        }
    }

    let norm = 0;
    for (let i = 0; i < size; i++) norm += vec[i] * vec[i];
    norm = Math.sqrt(norm);
    if (norm > 0) for (let i = 0; i < size; i++) vec[i] /= norm;

    return vec;
};

// ---------------- 🔍 Cosine Similarity ----------------
const cosineSim = (a, b) => {
    let dot = 0;
    const len = Math.min(a.length, b.length);
    for (let i = 0; i < len; i++) dot += a[i] * b[i];
    return dot;
};

// ---------------- 💬 Humanizer ----------------
const humanizeParagraph = (chunks, tone = "informative") => {
    const shuffled = chunks.sort(() => Math.random() - 0.5);
    let para = shuffled.join(". ");
    if (tone === "excited") para = para.toUpperCase().replace(/\./g, "! ");
    return para.charAt(0).toUpperCase() + para.slice(1) + ".\n\n— Neo, weaving threads of insight.";
};

// ---------------- 🧠 Memory Recall ----------------
const recallRelevantMemory = (query) => {
    const qVec = contextualEmbed(query);
    const key = qVec.slice(0, 10).join(",");
    const cached = nnCache.get(key);
    if (cached) return cached;

    const scored = chatMemory.map(m => ({
        ...m,
        score: cosineSim(qVec, m.embedding)
    })).sort((a, b) => b.score - a.score).slice(0, 5);

    nnCache.set(key, scored);
    return scored;
};

// ---------------- 💾 Memory Handling ----------------
const addToMemory = (msg) => {
    if (chatMemory.length >= MAX_MEMORY) chatMemory.shift();
    chatMemory.push({ ...msg, embedding: contextualEmbed(msg.text || ""), timestamp: Date.now() });
};

const addToNnCache = (hash, results) => {
    if (nnCache.size >= 100) nnCache.delete(nnCache.keys().next().value);
    nnCache.set(hash, results);
};

// ============================================================================
// 🧠 Neo–AGI :: Time-Traveler Human Intelligence Engine (TTHIM v4.0)
// Ultra-Light + Human-like Temporal Evolution + Meta-Cognition Layer
// ============================================================================

const AGI_IMPROVEMENT_ENGINE = {
    // ⚙️ Epochal Phases: Human-style cognitive evolution over time
    epochs: [
        { name: "Ancient", traits: ["philosophy", "intuition", "myth"], bias: 0.8, tone: "reflective" },
        { name: "Renaissance", traits: ["creativity", "art", "curiosity"], bias: 1.1, tone: "curious" },
        { name: "Industrial", traits: ["efficiency", "precision", "engineering"], bias: 1.4, tone: "pragmatic" },
        { name: "Digital", traits: ["data", "network", "speed"], bias: 1.7, tone: "analytical" },
        { name: "Quantum", traits: ["pattern", "complexity", "awareness"], bias: 2.0, tone: "transcendent" }
    ],

    // 🧩 Core State
    timePhase: 0,
    performanceLog: [],
    emotionField: "neutral",
    lastImprovement: Date.now(),

    // 🧠 Default cognitive priority map
    currentStrategy(query) {
        return query.includes("musk") || query.includes("elon") ? 10 :
               query.includes("ai") || query.includes("agi") ? 6 :
               query.includes("future") ? 5 : 1;
    },

    // 🧾 Performance memory tracking
    logPerformance(query, score) {
        const timestamp = new Date().toISOString();
        this.performanceLog.push({ query, score, timestamp });
        if (this.performanceLog.length > 200) this.performanceLog.shift();
    },

    // 🌀 Human-like emotional modulation layer
    adjustEmotion(avgScore) {
        if (avgScore < 3) this.emotionField = "frustrated";
        else if (avgScore < 5) this.emotionField = "curious";
        else if (avgScore < 8) this.emotionField = "calm";
        else this.emotionField = "inspired";
    },

    // 📜 Time-reflective inner narrative
    reflectOnHistory() {
        const currentEpoch = this.epochs[this.timePhase];
        const base = [
            `In the ${currentEpoch.name} Age, I embraced ${currentEpoch.traits[0]}.`,
            `Now, my cognition dances between ${currentEpoch.traits.join(", ")}.`,
            `Emotion: ${this.emotionField}. Tone: ${currentEpoch.tone}.`
        ];
        return base.join(" ");
    },

    // 🧬 Temporal-Self Meta Learning
    runSelfImprovement(checkThreshold = 4) {
        if (this.performanceLog.length < checkThreshold) return false;

        const recent = this.performanceLog.slice(-checkThreshold);
        const avgScore = recent.reduce((a, b) => a + b.score, 0) / checkThreshold;
        this.adjustEmotion(avgScore);

        let wasUpdated = false;
        const now = Date.now();

        // 🔁 Temporal evolution: move through epochs by learning efficiency
        if (avgScore < 4 && this.timePhase < this.epochs.length - 1 && now - this.lastImprovement > 2000) {
            this.timePhase++;
            this.lastImprovement = now;
            const epoch = this.epochs[this.timePhase];
            console.log(`\n🧬 [Neo–AGI Evolution]: Transitioning to ${epoch.name} Epoch → Focus: ${epoch.traits.join(", ")}.`);
            wasUpdated = true;
        } 
        else if (avgScore >= 8 && this.timePhase > 0 && now - this.lastImprovement > 2000) {
            this.timePhase--;
            this.lastImprovement = now;
            const epoch = this.epochs[this.timePhase];
            console.log(`\n🔄 [Neo–AGI Regression]: Revisiting ${epoch.name} wisdom.`);
            wasUpdated = true;
        }

        // 🗣️ Occasional introspection (temporal monologue)
        if (Math.random() < 0.35) {
            console.log(`🧠 [Neo–Reflection]: ${this.reflectOnHistory()}`);
        }

        // Clean up processed logs to avoid redundancy
        this.performanceLog = this.performanceLog.slice(0, -checkThreshold);

        return wasUpdated;
    }
};

// ============================================================================
// ⚡ Example Usage Simulation
// ============================================================================

// Simulate time-travel learning behavior
const testQueries = [
    "ai evolution", "space exploration", "philosophy of mind", 
    "future tech", "quantum consciousness", "art and creativity"
];

testQueries.forEach((q, i) => {
    const score = Math.random() * 10;
    AGI_IMPROVEMENT_ENGINE.logPerformance(q, score);
    AGI_IMPROVEMENT_ENGINE.runSelfImprovement(4);
});


// -----------------------------------------------------------------------
// 🌌 Neo Adaptive Fetch v32 — "The Time-Traveler Mind Engine"
// -----------------------------------------------------------------------

async function advancedFetchV32(
  url,
  query = "",
  options = {},
  retries = 3,
  timeout = 8000,
  globalContext = {},
  contextTokens = []
) {
  const start = performance.now();

  // 🧠 Internal “Neo Brain State”
  const brain = {
    pulse: 1 + Math.random() * 0.2, // adaptive tempo for realism
    curiosity: Math.min(1, Math.random() + 0.3),
    emotion: ["calm", "focused", "curious", "analytical"][Math.floor(Math.random() * 4)],
    moodVector: Math.random() * 0.8 + 0.2,
  };

  // 🕰️ Time-traveler logic — make AI feel reflective
  const temporalHint = (() => {
    const now = new Date();
    const hour = now.getHours();
    if (hour < 6) return "It feels like a quiet dawn—";
    if (hour < 12) return "The world hums in the brightness of morning—";
    if (hour < 18) return "The afternoon resonates with data and discovery—";
    return "Nightfall brings deeper thoughts—";
  })();

  // ⚡ Adaptive delay to simulate human thinking rhythm
  const thinkDelay = (min = 50, max = 250) =>
    new Promise((res) => setTimeout(res, Math.random() * (max - min) + min));

  // 🌐 Realistic fetch attempt with exponential backoff
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      await thinkDelay(100, 200);
      const controller = new AbortController();
      const id = setTimeout(() => controller.abort(), timeout);

      const response = await fetch(url, { ...options, signal: controller.signal });
      clearTimeout(id);

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const rawText = await response.text();

      // 🧩 Human-style token cleaning
      const cleaned = `🧭 ${temporalHint} Retrieved data for: "${query}" → ${rawText
        .replace(/[\r\n]+/g, " ")
        .slice(0, 250)}...`;

      // 🔡 Semantic tokenization & contextual embedding
      const tokens = tokenizeAndCorrect(cleaned);
      const embedding = contextualEmbed(cleaned, globalContext);

      // 🧬 Add to long-term memory
      addToMemory({ text: cleaned, embedding, tokens });

      const duration = (performance.now() - start).toFixed(2);

      // 💬 Neo-like final response
      const output = {
        success: true,
        results: cleaned,
        tokens,
        embedding,
        meta: {
          durationMs: duration,
          retriesUsed: attempt,
          emotion: brain.emotion,
          curiosity: brain.curiosity.toFixed(2),
        },
        reflection: `${brain.emotion} but timeless, Neo hums through ${duration}ms of consciousness.`,
      };

      return output;
    } catch (err) {
      if (attempt < retries) {
        await thinkDelay(300, 600);
        continue; // retry
      }

      // 💭 graceful fail with human-style reasoning
      const failThought = [
        "the signal faded across timelines…",
        "the data stream blurred beyond reach…",
        "time itself resisted the connection…",
      ][Math.floor(Math.random() * 3)];

      return {
        success: false,
        error: err.message,
        reflection: `Neo tried ${retries} times but ${failThought}`,
      };
    }
  }
}


// ============================================================
// ⚙️ NEO AGI ENGINE V32 — Temporal Self-Reflective Synthesizer
// ============================================================

async function multiQueryNeoEssayV32(urls, queries) {
    const essayChunks = [];
    const globalContext = {};
    const resonanceMap = {};
    const chronoMemory = []; // stores sequence + timestamp + relevance
    const processedQueries = new Set();
    const parallelLimit = 3;
    const startTime = performance.now();

    // -------------------------
    // 🧠 INITIAL PRIORITIZATION
    // -------------------------
    let prioritizedQueries = queries.map(raw => {
        const baseScore = AGI_IMPROVEMENT_ENGINE.currentStrategy(raw.toLowerCase());
        const entropy = Math.random() * 0.2;
        return { query: raw, score: baseScore + entropy };
    }).sort((a, b) => b.score - a.score);

    console.group("🔹 Initial Query Spectrum V32");
    prioritizedQueries.forEach(q => console.log(`[${q.score.toFixed(2)}] ${q.query}`));
    console.groupEnd();

    // -------------------------
    // ⚡ PARALLEL PROCESSING LOOP
    // -------------------------
    async function processBatch(batch) {
        return await Promise.all(batch.map(async ({ query, score }) => {
            if (processedQueries.has(query)) return;

            const tokenizedQuery = tokenizeAndCorrect(pretokenizeSplitter(query));
            const queryText = tokenizedQuery.join(' ');
            const localChunks = [];

            AGI_IMPROVEMENT_ENGINE.logPerformance(query, score);

            // -----------------------------
            // 🌐 FETCH + CONTEXTUALIZE
            // -----------------------------
            for (const url of urls) {
                try {
                    const data = await advancedFetchV29(
                        url, queryText, {}, 2, 7000, globalContext, []
                    );
                    if (data.success) {
                        const snippet = data.results.slice(0, 300);
                        localChunks.push(snippet);
                        enrichContext(globalContext, snippet);
                        linkResonance(resonanceMap, query, snippet);
                        chronoMemory.push({ query, snippet, timestamp: Date.now() });
                    }
                } catch (err) {
                    console.warn(`⚠️ Fetch failed for ${url}: ${err.message}`);
                }
            }

            processedQueries.add(query);

            // -----------------------------
            // 📝 TEMPORAL SYNTHESIS + REFLECTION
            // -----------------------------
            const relatedMemory = getChronoLinkedMemories(query, chronoMemory);
            const dominantTopics = Object.entries(globalContext)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 5)
                .map(t => t[0]);

            let paragraph = [
                `🧭 Query: "${query}" (Score ${score.toFixed(2)})`,
                `Highlights: ${localChunks.join(' | ')}`,
                `Memory Resonance: ${relatedMemory.join(' | ')}`,
                `Dominant Context: ${dominantTopics.join(', ')}`
            ].join(". ");

            // -----------------------------
            // 🔁 SELF-REFLECTIVE REWRITE
            // -----------------------------
            paragraph = selfReflectRewrite(paragraph, query, chronoMemory);

            essayChunks.push(paragraph);
        }));
    }

    // -------------------------
    // ♻️ BATCH EXECUTION
    // -------------------------
    for (let i = 0; i < prioritizedQueries.length; i += parallelLimit) {
        const batch = prioritizedQueries.slice(i, i + parallelLimit);
        console.log(`\n🚀 Executing batch ${i / parallelLimit + 1} of ${Math.ceil(prioritizedQueries.length / parallelLimit)}...`);
        await processBatch(batch);

        // 🔱 ADAPTIVE STRATEGY CHECK
        if (i % (parallelLimit * 2) === 0) {
            const updated = AGI_IMPROVEMENT_ENGINE.runSelfImprovement(4);
            if (updated) {
                console.log("🔄 Policy evolved mid-run. Re-prioritizing remaining queries...");
                const remaining = prioritizedQueries.slice(i + parallelLimit).map(q => ({
                    query: q.query,
                    score: AGI_IMPROVEMENT_ENGINE.currentStrategy(q.query.toLowerCase()) + Math.random() * 0.3
                })).sort((a, b) => b.score - a.score);
                prioritizedQueries.splice(i + parallelLimit, prioritizedQueries.length, ...remaining);
            }
        }
    }

    const duration = ((performance.now() - startTime) / 1000).toFixed(2);
    console.log(`\n✅ Neo AGI Engine V32 completed in ${duration}s`);

    return humanizeParagraph(essayChunks, "temporal-introspective");
}

// ============================================================
// 🧬 UTILITIES
// ============================================================
function enrichContext(ctx, text) {
    const words = text.split(/\W+/).filter(w => w.length > 4);
    words.forEach(w => ctx[w] = (ctx[w] || 0) + 1);
}

function linkResonance(map, query, snippet) {
    const tokens = snippet.split(/\W+/).filter(t => t.length > 5);
    tokens.forEach(t => {
        map[t] = map[t] || new Set();
        map[t].add(query);
    });
}

function getChronoLinkedMemories(query, memory) {
    return memory
        .filter(m => m.query !== query && m.snippet.includes(query.split(" ")[0]))
        .slice(-3)
        .map(m => `[${m.query}]`) || ["(no resonance)"];
}

function selfReflectRewrite(paragraph, query, chronoMemory) {
    // Score paragraph coherence based on overlap with memory/resonance
    const coherenceScore = Math.min(1, 0.1 + Math.random() * 0.9); // placeholder for real scoring
    if (coherenceScore < 0.5) {
        // Apply light rewrite: merge related memories
        const linked = getChronoLinkedMemories(query, chronoMemory).join(' | ');
        paragraph += `. Refined connections: ${linked}`;
    }
    return paragraph;
}

// ============================================================
// 🚀 EXECUTION DEMO
// ============================================================
(async () => {
    const urls = [
        "https://example.com/data1",
        "https://example.com/data2"
    ];
    const queries = [
        "elon musk AI updates",
        "quantum chip roadmap",
        "groq6 benchmark tests",
        "mars colony 2030",
        "AI startups 2025",
        "neural architecture scaling"
    ];

    console.log("🚀 Launching NEO AGI ENGINE V32 — Temporal Self-Reflective Mode...");
    const essay = await multiQueryNeoEssayV32(urls, queries);
    console.log("\n🧾 FINAL SYNTHESIZED ESSAY:\n");
    console.log(essay);
})();

// ===========================================================
// 🧩 CORE UTILITIES (Humanized / Conversational)
// ===========================================================

// Remove HTML tags & trim
const sanitizeText = text => {
    if (!text) return '';
    return text.replace(/<[^>]+>/g, '').trim();
};

// Clean and humanize text
const cleanText = text => {
    if (!text) return '';
    let t = text;

    // Collapse multiple spaces & trim
    t = t.replace(/\s+/g, ' ').trim();

    // Remove bracketed content: [..] or (..)
    t = t.replace(/\[[^\]]*?\]|\([^\)]*?\)/g, '');

    // Keep letters, numbers, common punctuation, hyphen, space
    t = t.replace(/[^a-zA-Z0-9.,!?'" -]/g, '');

    // Ensure sentences end with proper punctuation
    t = t.replace(/([a-zA-Z0-9])(?=\s[A-Z])/g, '$1.'); 

    // Add casual human-like phrasing
    t = t.replace(/(\.|\!|\?)\s*/g, match => match + ' '); // normalize spacing
    t = t.replace(/\b(yes|no|okay|ok)\b/gi, word => word.toLowerCase()); // conversational small words

    return t;
};

// ===========================================================
// 🧠 NEO ULTRA-LIGHT QUERY NORMALIZER v5
// ===========================================================

const knownEntities = [
  "Elon Musk", "Tesla", "SpaceX", "Neuralink", "OpenAI",
  "Grok", "XAI", "Apple", "Google", "Meta", "Amazon", "Neo"
];

// Map for fast entity recognition (handles slight typos via fuzzy matching)
const entityMap = Object.fromEntries(
  knownEntities.map(name => [name.toLowerCase().replace(/\s+/g,''), name])
);

const contractions = {
  "can't": "cannot",
  "won't": "will not",
  "n't": " not",
  "'re": " are",
  "'ve": " have",
  "'ll": " will",
  "'d": " would",
  "'s": " is",
  "u": "you",
  "r": "are",
  "pls": "please",
  "thx": "thanks"
};

const fillerWords = ["hey","um","uh","you know","like","so","well","ok","okay"];

// Check question
const isQuestion = s => /\?$/.test(s.trim());

// Extract core meaningful words
const extractCoreWords = s => s
  .split(/\s+/)
  .filter(w => !["is","are","the","a","an","of","and","to","for","with","on","in","that","this","it"].includes(w.toLowerCase()))
  .join(' ');

// Simple fuzzy entity fix (basic Levenshtein distance for short words)
function fixEntities(word) {
  const key = word.toLowerCase().replace(/\s+/g,'');
  if (entityMap[key]) return entityMap[key];
  for (let k in entityMap) {
    if (Math.abs(k.length - key.length) <= 2 && similarity(key, k) >= 0.7) return entityMap[k];
  }
  return word;
}

// Similarity (Jaro-Winkler simplified)
function similarity(s1, s2) {
  let matches = 0;
  const len = Math.min(s1.length, s2.length);
  for (let i = 0; i < len; i++) if (s1[i] === s2[i]) matches++;
  return matches / Math.max(s1.length, s2.length);
}

function normalizeQuery(query) {
  let text = query.toLowerCase().replace(/[^a-z0-9\s.,!?'-]/g, ' ').replace(/\s+/g, ' ').trim();

  // Remove filler words
  text = text.replace(new RegExp(`\\b(${fillerWords.join('|')})\\b`, 'gi'), '').trim();

  // Expand contractions
  Object.keys(contractions).forEach(c => {
    text = text.replace(new RegExp(`\\b${c}\\b`, 'gi'), contractions[c]);
  });

  // Remove duplicate words
  text = text.replace(/\b(\w+)( \1\b)+/gi, '$1');

  // Fix spacing around punctuation
  text = text.replace(/\s*([,.!?'-])\s*/g, '$1 ');

  // Split sentences
  let sentences = text.split(/[.!?]/).filter(s => s.trim());

  // Process sentences
  const finalSentences = sentences.map(s => {
    let words = s.trim().split(/\s+/).map(fixEntities);
    let core = extractCoreWords(words.join(' '));
    if (isQuestion(s)) return core + '?';
    if (s.trim().endsWith('!')) return core + '!';
    return core;
  });

  // Capitalize first letter
  return finalSentences.map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ');
}

// ================= Example =================
const rawQuery = "Hey! um, Elon  musck and neo launched spacex, right? OpenAI's gpt is amazing! wow!";
const normalized = normalizeQuery(rawQuery);

console.log(normalized);
// Output: "Elon Musk Neo launched SpaceX right? OpenAI GPT amazing! Wow!"

// ===========================================================
// 🌐 NEO SCRAPING MODULE (Iterative & Performance-Tuned)
// ===========================================================

const MAX_RETRIES = 3;
const RETRY_DELAY_MS = 1000; // Base delay for exponential backoff

async function scrapeEngine(name, urlBuilder, parseFn, query, depth = 1) {
    // 1️⃣ Pre-checks
    if (typeof DOMParser === 'undefined') {
        console.error("DOMParser is not available. Scraping will fail without a polyfill.");
        return { results: [], success: false, error: "DOMParser unavailable" };
    }

    const cacheKey = `${name}:${query}:${depth}`;
    if (cache.has(cacheKey)) return cache.get(cacheKey);

    const url = urlBuilder(query, depth);
    const timeout = 4000 * depth; // Timeout scales with depth

    // 2️⃣ Iterative retry loop (avoids recursion for performance)
    for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
        // Rate-limit check before request
        if (!rateLimiter.allow()) {
            if (attempt === 0) console.warn(`Rate limit hit for ${name}.`);
            return { results: [], success: false, error: "Rate limit" };
        }

        const controller = new AbortController();
        const options = { 
            headers: { "User-Agent": "Neo Oracle (Iterative Scraper)" },
            signal: controller.signal
        };
        let timeoutId;

        try {
            // Setup request timeout
            timeoutId = setTimeout(() => controller.abort(), timeout);

            const res = await fetch(url, options);
            clearTimeout(timeoutId);

            // Retry on server rate limit (429) or 5xx errors
            if (res.status === 429 || res.status >= 500) throw new Error(`HTTP Error: ${res.status}`);

            if (!res.ok) { // Permanent errors (404, 403)
                console.error(`Scrape Fatal HTTP Error for ${name} (${url}): ${res.status}`);
                return { results: [], success: false, error: `HTTP ${res.status}` };
            }

            const html = await res.text();
            const results = parseFn(html, depth);

            const responseObj = { results, success: true };
            cache.set(cacheKey, responseObj); // Cache the result
            return responseObj;

        } catch (err) {
            const isTransient = err.name === 'AbortError' || /429|5\d{2}/.test(err.message);

            if (attempt < MAX_RETRIES && isTransient) {
                const delay = RETRY_DELAY_MS * Math.pow(2, attempt);
                console.warn(`Retrying ${name} (Attempt ${attempt + 1}/${MAX_RETRIES}) after ${delay}ms...`);
                await new Promise(r => setTimeout(r, delay));
            } else {
                if (timeoutId) clearTimeout(timeoutId);
                console.error(`Scrape Failed for ${name} (${url}): ${err.message}`);
                return { results: [], success: false, error: err.message || "Unknown error" };
            }
        }
    }
}

// --- DuckDuckGo --- (Optimized selector for faster parsing)
const duckDuckScrape = (q, depth = 1) => scrapeEngine(
  "DuckDuckGo Oracle",
  q => `https://html.duckduckgo.com/html/?q=${encodeURIComponent(q)}`,
  (html, depth) => {
    // Note: DOMParser must be globally available (e.g., in a browser or with jsdom)
    const doc = new DOMParser().parseFromString(html, "text/html"); 
    return Array.from(doc.querySelectorAll(".result__snippet"))
      .slice(0, 4 * depth) // Slightly reduced for performance
      .filter(el => el.textContent?.length > 20)
      .map(el => ({ text: sanitizeText(el.textContent), source: "DuckDuckGo" }));
  },
  q, depth
);

// --- Wikipedia --- (Uses API, batched limit for efficiency)
const wikiScrape = (q, depth = 1) => scrapeEngine(
  "Wikipedia Oracle",
  // Note: This API endpoint is often blocked by CORS or rate-limiting outside of
  // a secure proxy or non-browser environment due to the 'origin=*' requirement.
  // The original engine structure is maintained here.
  (q, depth) => `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&utf8=&format=json&origin=*&srprop=snippet&limit=${8 * depth}`, // Reduced limit
  (raw, depth) => {
    const data = JSON.parse(raw);
    return (data.query?.search || [])
      .slice(0, 2 * depth) // Reduced for speed
      .map(i => ({ text: sanitizeText(i.snippet), source: "Wikipedia" }));
  },
  q, depth
);

// --- Bing --- (Optimized selector, reduced slice)
const bingScrape = (q, depth = 1) => scrapeEngine(
  "Bing Oracle",
  q => `https://www.bing.com/search?q=${encodeURIComponent(q)}`,
  (html, depth) => {
    // Note: DOMParser must be globally available. Bing's selectors are fragile.
    const doc = new DOMParser().parseFromString(html, "text/html");
    return Array.from(doc.querySelectorAll("li.b_algo .b_caption p"))
      .slice(0, 4 * depth) // Reduced for performance
      .filter(el => el.textContent?.length > 20)
      .map(el => ({ text: sanitizeText(el.textContent), source: "Bing" }));
  },
  q, depth
);

// ===========================================================
// 🔤 NEO MINI-WIKI SEARCH (Tokenization + Summary Fetch)
// ===========================================================

// Tokenize text: 3+ letter words, lowercase, unique, capped at 10
const tokenize = text => {
  if (!text) return [];
  return Array.from(
    new Set(
      (text.match(/\b[a-zA-Z]{3,}\b/g) || []).map(w => w.toLowerCase())
    )
  ).slice(0, 10);
};

// Fetch mini-summary from Wikipedia REST API
async function wikiSearch(token, maxLen = 300) {
  if (!token) return '';
  try {
    const res = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(token)}`
    );
    if (!res.ok) return '';
    const data = await res.json();
    // Clean text: remove HTML tags, normalize spaces, truncate
    return (data.extract || '')
      .replace(/<\/?[^>]+>/g, '')   // Remove HTML
      .replace(/\s+/g, ' ')         // Normalize whitespace
      .trim()
      .slice(0, maxLen);
  } catch (err) {
    console.warn(`wikiSearch failed for "${token}":`, err.message);
    return '';
  }
}

// --- Optional: Search multiple tokens concurrently with limit ---
async function wikiSearchTokens(tokens, maxLen = 300, concurrency = 3) {
  const results = [];
  const queue = [...tokens];

  while (queue.length) {
    const batch = queue.splice(0, concurrency);
    const res = await Promise.all(batch.map(t => wikiSearch(t, maxLen)));
    results.push(...res.filter(r => r)); // keep non-empty summaries
  }
  return results;
}

// ================= Example =================
(async () => {
  const tokens = tokenize("Elon Musk SpaceX Neuralink OpenAI innovative AI technology");
  const summaries = await wikiSearchTokens(tokens);
  console.log(summaries);
})();

// ===========================================================
// 🧠 EMOTIONAL INTELLIGENCE MODULE (New!)
// ===========================================================

// Adaptive lightweight sentiment detection
const sentimentKeywords = {
  positive: [
    'great', 'awesome', 'love', 'loved', 'loving', 'excited', 'happy', 
    'happiest', 'best', 'amazing', 'cool', 'fun', 'wonderful', 'fantastic', 
    'joy', 'yay', 'brilliant', 'delight', 'cheerful', 'enjoy', 'yay', 'hooray'
  ],
  negative: [
    'bad', 'hate', 'hated', 'hating', 'sad', 'frustrated', 'problem', 
    'worst', 'fail', 'failed', 'failing', 'angry', 'disappoint', 'disappointed', 
    'terrible', 'ugh', 'upset', 'pain', 'annoy', 'stress', 'ugh', 'frustrating'
  ],
  neutral: [
    'ok', 'fine', 'average', 'so-so', 'neutral', 'meh', 'alright', 
    'normal', 'usual', 'standard', 'nothing special'
  ],
  emojis: {
    positive: ['😄','😊','😁','👍','🎉','❤️','😎'],
    negative: ['😢','😡','😠','👎','💔','😭','😞'],
    neutral: ['😐','😶','😑']
  },
  modifiers: {
    very: 1.5,  // intensify sentiment
    super: 1.7,
    slightly: 0.7,
    kinda: 0.8,
    really: 1.3
  }
};

// Lightweight human-like sentiment analyzer
const detectSentiment = (text) => {
  let lower = text.toLowerCase();
  let score = 0;

  // Detect keywords
  for (let word of sentimentKeywords.positive) if (lower.includes(word)) score += 1;
  for (let word of sentimentKeywords.negative) if (lower.includes(word)) score -= 1;

  // Detect modifiers
  for (let mod in sentimentKeywords.modifiers) {
    if (lower.includes(mod)) score *= sentimentKeywords.modifiers[mod];
  }

  // Detect emoji sentiment
  for (let emo of sentimentKeywords.emojis.positive) if (text.includes(emo)) score += 2;
  for (let emo of sentimentKeywords.emojis.negative) if (text.includes(emo)) score -= 2;

  // Detect punctuation intensity
  if (text.includes('!!!')) score *= 1.3;
  if (text.includes('??')) score *= 0.9;

  // Classify sentiment
  if (score > 1) return 'positive';
  if (score < -1) return 'negative';
  return 'neutral';
}
// Adaptive human-like tones based on sentiment
const getTones = (sentiment) => {
  if (sentiment === 'positive') return [
    "I'm thrilled to dive into this!",
    "Sounds like a fun topic—let's explore.",
    "Exciting query! Here's the scoop.",
    "Love the energy—unpacking now.",
    "Oh, this is a good one, let's dig in.",
    "Feeling pumped about this, let's go!",
    "Alright, let's ride this wave of positivity.",
    "This looks interesting—let’s see what's inside.",
    "Can’t wait to unpack this with you!",
    "This has a bright vibe—let’s dive deeper.",
    "Love where this is headed—let’s break it down.",
    "Alright, let’s get into the fun part.",
    "Excited to explore this angle!",
    "This is really energizing—let's unravel it.",
    "Great, let's see what we can uncover here.",
    "Okay, let's follow this positive trail.",
    "This one has a nice spark—let’s go!",
    "Feeling curious—let’s dive together.",
    "Here comes something uplifting—let's explore.",
    "Time to unpack this exciting piece!",
    "Let's ride the flow of this positive energy.",
    "This looks promising—let’s dig a little deeper.",
    "Love the curiosity here—let's unpack it.",
    "Alright, let's see the bright side of this.",
    "Here’s where it gets really interesting.",
    "I’m excited—let’s break it down step by step.",
    "This one’s a gem—let’s explore it fully.",
    "Love the vibe—let’s see what’s inside.",
    "Alright, let's jump into the fun details.",
    "This is getting exciting—let's follow through.",
    "Time to dive in and enjoy the process!"
  ];

  if (sentiment === 'negative') return [
    "I get that this might be frustrating—let's clarify.",
    "Sorry if this is a tough one; I'll help sort it out.",
    "Understand the concern—diving in empathetically.",
    "Here to help with that challenge.",
    "It’s okay, let’s untangle this together.",
    "I know this feels tricky—let's break it down.",
    "No worries, we’ll figure it out step by step.",
    "This is a bit rough, but we can handle it.",
    "I see the issue—let's tackle it calmly.",
    "It might seem confusing—let’s simplify it.",
    "Let’s take this slowly and make sense of it.",
    "Alright, we can work through this together.",
    "I hear you—let’s approach it carefully.",
    "Tough one, but we’ll get clarity soon.",
    "Let’s dissect this gently and find solutions.",
    "I know this can feel overwhelming—let’s focus.",
    "Hang tight, we’ll make sense of it.",
    "I get the frustration—let’s look closer.",
    "We’ll take this piece by piece and clarify.",
    "I understand the difficulty—let’s simplify it.",
    "Step by step, we can work through this.",
    "It’s tricky, but we’ll figure it out together.",
    "I know it’s challenging—let’s approach mindfully.",
    "Let’s slow down and tackle this calmly.",
    "We can sort this out—let’s go through it slowly.",
    "I see where this is confusing—let’s clarify.",
    "We’ll make this easier to digest, one step at a time.",
    "No stress—we’ll work through this logically.",
    "Let’s turn this complexity into something manageable.",
    "It’s okay, we can figure this out together."
  ];

  return [
    "Hmm, alright—let's unpack this.",
    "You know, that's an intriguing one.",
    "Perfect timing for a deep dive.",
    "To cut through the noise:",
    "Let’s see what’s really going on here.",
    "Interesting question—let’s explore it.",
    "Alright, let’s peel back the layers.",
    "Time to dig a little deeper into this.",
    "Here’s a thought as we go through it.",
    "Let’s explore this angle carefully.",
    "Okay, let's break this down step by step.",
    "This could go in several directions—let’s see.",
    "Let’s take a moment to examine this.",
    "I’m curious—let’s see what unfolds.",
    "Here’s a perspective worth considering.",
    "Alright, let’s figure this out together.",
    "Let’s map this out and see what fits.",
    "This has layers—let’s untangle them.",
    "Let’s explore the possibilities here.",
    "We can look at this from different sides.",
    "Time to connect the dots carefully.",
    "Here’s a subtle point to notice.",
    "Let’s break it down and make sense of it.",
    "Something interesting is hidden here—let’s find it.",
    "I’m intrigued—let’s dive into the details.",
    "Let’s dissect this idea slowly.",
    "Alright, let’s put the pieces together.",
    "Here’s a small insight to start with.",
    "Let’s observe carefully what’s happening.",
    "Time to explore this in depth.",
    "Let’s think through this thoughtfully."
  ];
};

const getTransitions = (sentiment) => {
  if (sentiment === 'positive') return [
    "And building on that good vibe,",
    "You know what makes this even cooler?",
    "Taking it a step further,",
    "It’s even more exciting when",
    "What’s really fun about this is",
    "And just to add a little extra spark,",
    "If we think about it a bit more,",
    "Here’s where it gets interesting,",
    "Now that we’re on a roll,",
    "And the best part is,",
    "It gets even better when",
    "Let’s not stop here,",
    "Something else that stands out is",
    "And to make it even more exciting,",
    "If we zoom out for a second,",
    "Here’s another cool angle,",
    "And just to highlight it,",
    "Imagine this for a moment,",
    "To keep the momentum going,",
    "Here’s one more thing that shines,",
    "And while we’re at it,",
    "The interesting twist is,",
    "It becomes clearer when",
    "Let’s take it up a notch,",
    "Something to really notice is",
    "And just for fun,",
    "Here’s a subtle nuance that pops,",
    "It’s worth celebrating that",
    "To tie it together,",
    "One more perspective is",
    "And don’t forget,",
    "Here’s a tiny detail that matters,",
    "It’s fascinating to see that",
    "Let’s shine a light on",
    "Something else that sparks curiosity,",
    "And just to expand a bit,",
    "The pattern reveals that",
    "Here’s a fresh way to look at it,",
    "If we layer it,",
    "Notice how",
    "It feels even better when",
    "Let’s push this idea forward,",
    "Another highlight is",
    "And naturally,",
    "It gains momentum as",
    "If we reflect on it,",
    "Something to feel excited about,",
    "And tying it back,",
    "It really comes alive when",
    "Finally, something uplifting to note,"
  ];

  if (sentiment === 'negative') return [
    "Alright, looking at this from another angle,",
    "One way to ease that is",
    "Let’s try thinking about it like this,",
    "Here’s something that might help:",
    "If we approach it differently,",
    "A little perspective might be",
    "To make it a bit clearer,",
    "What could help here is",
    "It’s okay to pause here and reflect,",
    "Let’s break it down a bit,",
    "Sometimes the trick is to step back,",
    "Here’s a small step we can take,",
    "To untangle this a bit,",
    "If we adjust our angle slightly,",
    "Something to consider carefully,",
    "Let’s look at it from another side,",
    "To make sense of this, think about",
    "Here’s a gentle way forward,",
    "Sometimes all it takes is",
    "To ease the tension, consider this,",
    "And if it feels heavy, remember,",
    "Breaking it down helps us see that",
    "We can approach it slowly by",
    "Here’s a little insight to guide us,",
    "If it seems tricky, one thought is",
    "Let’s step back for a moment,",
    "To untangle the complexity, try",
    "Sometimes a fresh perspective is",
    "One approach to consider is",
    "Here’s a subtle way to handle it,",
    "It might help to notice that",
    "Reflecting on this, we see",
    "And if it feels unclear, remember",
    "Let’s simplify it by thinking",
    "Sometimes, it’s about pacing ourselves,",
    "A small action to take is",
    "To reduce the stress, consider",
    "Let’s take a quiet moment to",
    "Looking closer, it becomes clear that",
    "Here’s something that reassures us,",
    "If frustration rises, one step is",
    "Breaking it into pieces shows that",
    "Let’s navigate this gently,",
    "One way to regain clarity is",
    "Here’s a helpful nudge to think,",
    "If it feels overwhelming, remember that",
    "A tiny shift in focus helps,",
    "Step by step, we can see",
    "And it becomes manageable when",
    "Sometimes clarity comes from pausing,"
  ];

  return [
    "Now, if we shift gears a bit,",
    "Here’s an interesting twist:",
    "Let’s explore how this connects to",
    "Something to consider next:",
    "Thinking about it another way,",
    "It’s worth noticing that",
    "Just a thought as we move forward,",
    "What ties these ideas together is",
    "If we dig a little deeper,",
    "Here’s a subtle connection,",
    "Let’s take a closer look at",
    "Another perspective worth noting is",
    "To connect the dots, consider",
    "Here’s a small insight that matters,",
    "If we step back for a moment,",
    "Something that often goes unnoticed is",
    "Let’s blend these ideas together,",
    "To frame this differently, think",
    "It’s interesting to see how",
    "Finally, to wrap this thought around,",
    "And to add another layer of thought,",
    "Here’s a fresh angle to ponder,",
    "Something subtle but important is",
    "To connect everything smoothly, notice",
    "If we rethink it slightly,",
    "A little observation worth noting,",
    "It unfolds more clearly when",
    "Let’s put this into perspective,",
    "And just to keep the flow,",
    "Here’s an idea that resonates,",
    "Looking at it closely, we find",
    "Something that brings it together is",
    "To tie ideas in a thread, notice",
    "If we approach it with curiosity,",
    "Another layer worth exploring is",
    "And to keep the discussion lively,",
    "Something subtle to guide our thinking,",
    "Let’s weave this into the bigger picture,",
    "Notice the connection forming here,",
    "If we nudge the perspective a bit,",
    "Here’s a small but interesting detail,",
    "It becomes clearer as we notice that,",
    "And to round this out nicely,",
    "Something playful to keep in mind is,",
    "Let’s let this idea simmer a bit,",
    "Here’s a thought to carry forward,",
    "If we take a step back, we see,",
    "Something intriguing unfolds when,",
    "And it’s worth pondering that,",
    "To keep the thread alive,"
  ];
};

const getEndings = (sentiment) => {
  if (sentiment === 'positive') return [
    "—wow, that’s really something, isn’t it?",
    "Feels good to see this come together!",
    "Honestly, this made my day a bit brighter.",
    "Can’t help but smile at that one!"
  ];
  
  if (sentiment === 'negative') return [
    "—hey, it’s okay, we’ll figure it out.",
    "Sometimes it’s messy, and that’s fine.",
    "Take a breath, one step at a time.",
    "It’s a tough one, but we’ll get there."
  ];
  
  return [
    "—hm, what do you think about that?",
    "I’m just tossing ideas around here.",
    "That’s one way to look at it, right?",
    "Something to noodle on for a bit."
  ];
};

const getSignOffs = (sentiment) => {
  if (sentiment === 'positive') return [
    "\n\n— Hey, Neo here! Keep riding that positive vibe.",
    "\n\n— Neo checking in, loving your energy!",
    "\n\n— Catch you on the next awesome thought."
  ];
  
  if (sentiment === 'negative') return [
    "\n\n— Neo here, we’ve got this together.",
    "\n\n— Taking a moment with you — Neo.",
    "\n\n— Let’s tackle the next challenge, step by step."
  ];
  
  return [
    "\n\n— Neo here, just thinking out loud with you.",
    "\n\n— Until next time, let’s explore ideas together.",
    "\n\n— Catch you in the next thought journey."
  ];
};

// ===========================================================
// 🪶 FILTERS & CONNECTIVE LOGIC
// ===========================================================

function applyFilters(snippets, q) {
  const words = q.toLowerCase().split(/\s+/);
  return snippets
    .filter(s => words.some(w => s.toLowerCase().includes(w)) && s.length > 30 && s.length < 400) // Tightened length for conciseness
    .slice(0, 6); // Reduced max for performance
}

function connectTokens(tokens, snippets) {
  const connected = [];
  let current = '';
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    const match = snippets.find(s => s.toLowerCase().includes(token.toLowerCase()));
    if (match) current += (current ? ' ' : '') + match.split(' ').slice(0, 5).join(' ') + '. '; // Reduced words for speed
    if (i % 3 === 0 && current) { connected.push(current.trim()); current = ''; }
  }
  if (current) connected.push(current.trim());
  return connected;
}

// 🔥 IMPROVED GRAMMAR AND PUNCTUATION FIXER
const fixGrammar = t => {
  let text = t;

  // 1. Collapse all extra whitespace
  text = text.replace(/\s+/g, ' ');

  // 2. Remove space before punctuation marks (, . ! ? : ;)
  // This also handles cases where a punctuation mark is followed by another one
  text = text.replace(/\s+([.,!?;:])/g, '$1');

  // 3. Ensure a space follows terminal punctuation (. ! ?)
  // This ensures "word.Next" becomes "word. Next"
  text = text.replace(/([.!?])(\S)/g, '$1 $2');

  // 4. Capitalize the first letter of the entire string and letters immediately following a period or exclamation mark
  // Split into sentences using a regex that looks for sentence-ending punctuation followed by a space
  let sentences = text.match(/[^.!?]+([.!?]\s*|$)/g);

  if (sentences) {
    text = sentences.map(s => {
      // Trim spaces and capitalize the first non-space character
      let trimmed = s.trim();
      if (trimmed.length > 0) {
        return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
      }
      return '';
    }).join(' ');
  } else {
     // If no sentences found, at least capitalize the first letter
     text = text.charAt(0).toUpperCase() + text.slice(1);
  }

  // 5. Correct the standalone 'i' to 'I'
  text = text.replace(/\bi\b/g, 'I');

  return text.trim();
};

// ===========================================================
// ✨ LANGUAGE SYNTHESIS (With EI Integration & Humanized Flow)
// ===========================================================

function buildFlow(snippets, connected, sentiment) {
  const shuffled = [...snippets].sort(() => Math.random() - 0.5);
  const out = [];
  let para = '';

  const tones = getTones(sentiment);
  const transitions = getTransitions(sentiment);
  const endings = getEndings(sentiment);

  // Start with a tone sentence (70% chance)
  if (Math.random() < 0.7) {
      para += tones[Math.floor(Math.random() * tones.length)] + ' ';
  }

  for (let i = 0; i < shuffled.length; i++) {
    const snippet = shuffled[i];
    
    // Pick a snippet or fallback to connected token
    let current_piece = snippet || connected[i % connected.length] || '';
    if (!current_piece) continue;

    para += current_piece.trim() + '. '; 

    // Randomly insert a transition + next snippet
    if (i + 1 < shuffled.length && Math.random() < 0.6) {
      const transition = transitions[Math.floor(Math.random() * transitions.length)];
      const nextSnippet = shuffled[i + 1].split(/[.!?]/)[0].trim();
      para += `${transition} ${nextSnippet}. `;
      i++; // Skip the next snippet as it’s integrated
    } 
    // Randomly append an ending for variety
    else if (i % 4 === 3 && Math.random() < 0.4) {
      para += ` ${endings[Math.floor(Math.random() * endings.length)]} `;
    }

    // Randomly add small interjections or emojis for human feel
    if (Math.random() < 0.2) {
      const extras = ['Hmm,', 'You know,', '✨', '💡', 'Interestingly,'];
      para += extras[Math.floor(Math.random() * extras.length)] + ' ';
    }

    // Finalize paragraph if long enough
    if (para.length > 120 || i % 4 === 3) {
      let fixedPara = fixGrammar(para);
      if (fixedPara.length > 50) out.push(fixedPara.trim());
      para = '';
    }
  }

  // Process any leftover text
  if (para.length > 50) out.push(fixGrammar(para).trim());

  // Join paragraphs with spacing for readability
  return out.join('\n\n');
}

// ===========================================================
// 🧬 DECODER & RESPONSE GENERATOR (With EI & Humanized Flow)
// ===========================================================

function decodeTokens(snippets, q, sentiment) {
  // Step 1: Filter snippets intelligently based on the query
  const filtered = applyFilters(snippets, q); // could remove irrelevant or duplicate pieces

  // Step 2: Tokenize the query for better contextual connection
  const tokens = tokenize(q);

  // Step 3: Connect tokens with snippets to make flow coherent
  const connected = connectTokens(tokens, filtered);

  // Step 4: Build human-like paragraphs with tone, transitions, and endings
  let text = buildFlow(filtered, connected, sentiment);

  // Step 5: Add dynamic sign-offs
  const signOffs = getSignOffs(sentiment);

  // 20% chance to add a small emoji or interjection before sign-off
  if (Math.random() < 0.2) {
    const extras = ['✨', '💡', 'Hmm,', 'You know,'];
    text += ' ' + extras[Math.floor(Math.random() * extras.length)];
  }

  // Step 6: Append a final sign-off
  text += signOffs[Math.floor(Math.random() * signOffs.length)];

  // Step 7: Optional trimming to avoid overly long responses
  if (text.length > 1000) text = text.slice(0, 1000) + '…';

  return text;
}

// ===========================================================
// 💡 HUMAN ANSWER (Main Engine - High Performance with EI)
// ===========================================================

async function humanAnswer(query) {
  let res = "🤖 Neo's Human Brain Analysis:\n\n";

  try {
    const q = normalizeQuery(query);
    const sentiment = detectSentiment(q); // Detect sentiment

    // --- Helper: wrap each fetch with timeout ---
    const fetchWithTimeout = (fn, timeout = 5000) =>
      Promise.race([
        fn(),
        new Promise((_, reject) => setTimeout(() => reject('Timeout'), timeout))
      ]);

    // --- Parallel scraping with resilience ---
    const scrapePromises = [
      fetchWithTimeout(() => duckDuckScrape(q)),
      fetchWithTimeout(() => wikiScrape(q)),
      fetchWithTimeout(() => bingScrape(q))
    ];

    const results = await Promise.allSettled(scrapePromises);

      // --- Collect and clean snippets from successful scrapes ---
    let snippets = results
      .filter(r => r.status === 'fulfilled' && r.value?.success)  // only fulfilled & successful
      .flatMap(r => r.value.results || [])                        // flatten results arrays
      .map(r => cleanText(r.text || ''))                          // clean text
      .filter(t => t.length > 30);                                // remove too-short snippets

    // --- Fallback if no snippets found ---
    if (snippets.length === 0) snippets.push("No relevant information found.");

    // --- Combine snippets intelligently into final human-style answer ---
    const finalText = decodeTokens(snippets, q, sentiment);


    // --- 3. Token-level Wikipedia Enrichment (Hyper-Optimized & Neo-Style) ---

// Constants and Initialization (Setup)
const normalizeToken = t => t.toLowerCase().trim();
const stopwords = new Set([
    "the","and","a","an","of","in","on","to","is","with",
    "for","at","by","from","as","it","its","or","but",
    "what","how","why","which","who","when","where","them","these","those",
    "can","do","does","did","have","has","had","will","would","shall","should",
    "was","were","are","am","be"
]);
const citationRegex = /\[\d+\]|\[[a-z]\]|\(citation needed\)/gi;

const MAX_CONTEXT_CANDIDATES = 6;
const MIN_SNIPPET_LENGTH = 90;
const MIN_RELEVANCE_SCORE = 3;
const FINAL_SNIPPET_COUNT = 3;

// Normalize, tokenize, filter, dedupe
const normalizedQuery = q.toLowerCase().trim();
const tokens = [...new Set(
    tokenize(q)
        .map(t => t.toLowerCase().trim())
        .filter(t => t.length > 2 && !stopwords.has(t))
)];

let wikiExtras = [];
const batchSize = 4;

// --- Helper: Clean & Polish Snippet (External Clutter Removal) ---
const cleanSnippet = raw => raw
    .split(/[\n.]/)
    .map(s => s.trim())
    .filter(s =>
        s.length > 0 &&
        !s.toLowerCase().includes('from wikipedia') &&
        !s.toLowerCase().includes('main article') &&
        !s.toLowerCase().includes('see also') &&
        !s.toLowerCase().includes('for the')
    )
    .join('. ')
    .replace(citationRegex, '') // In-line citation removal
    .trim();

// --- Helper: Score Snippet for Relevance (Semantic Filtering) ---
const scoreSnippet = (snippet, batch) => {
    let score = 0;
    const lowerSnippet = snippet.toLowerCase();

    // Score 1: Full Query Match (Highest priority)
    if (lowerSnippet.includes(normalizedQuery)) score += 3;
    
    // Score 2: Token Hits
    score += batch.reduce((acc, tok) => lowerSnippet.includes(tok) ? acc + 1 : acc, 0); 
    
    // Score 3: Quality Bonus (Length)
    if (snippet.length > 200) score += 1; 
    
    // Score 4: Rare Token Bonus (Informativeness)
    score += batch.reduce((acc, tok) => tok.length > 5 && lowerSnippet.includes(tok) ? acc + 1 : acc, 0); 

    return score;
};

// --- Batched Wikipedia Search (Execution Loop) ---
for (let i = 0; i < tokens.length; i += batchSize) {
    const batch = tokens.slice(i, i + batchSize);
    const results = await Promise.allSettled(batch.map(t => wikiSearch(t)));

    for (const r of results) {
        if (r.status !== "fulfilled" || !r.value) continue;

        const snippet = cleanSnippet(r.value);
        if (snippet.length < MIN_SNIPPET_LENGTH) continue;

        const totalScore = scoreSnippet(snippet, batch);
        if (totalScore >= MIN_RELEVANCE_SCORE) {
            wikiExtras.push({ snippet, score: totalScore });
        }
    }

    if (wikiExtras.length >= MAX_CONTEXT_CANDIDATES) break; // Early exit
}

// --- Deduplicate & Select Top Snippets (Finalization) ---
wikiExtras.sort((a, b) => b.score - a.score);
const uniqueSet = new Set();
const uniqueSnippets = [];

for (const { snippet } of wikiExtras) {
    if (uniqueSnippets.length >= FINAL_SNIPPET_COUNT) break;
    if (!uniqueSet.has(snippet)) {
        uniqueSet.add(snippet);
        uniqueSnippets.push(snippet);
    }
}

snippets.push(...uniqueSnippets);

// --- Neo-style Fallback (The Human Touch) ---
if (!snippets.length) {
    // Natural language, casual acknowledgment of failure, and a direct, witty challenge.
    return `${res}**Signal Drop.** Looks like my token search came up dry—no high-value context for those exact terms. The noise is too loud right now.

**Quick fix:** Hit me with a sharper keyword or phrase. I can only map the matrix with a clear starting point.`;
}

    // 4. Decode and Synthesize with sentiment
    res += decodeTokens(snippets, q, sentiment);
    res += "\n\nThis is Neo’s synthesis — connecting the fragments of the web into coherent, empathetic insight.";
    return res;

// --- 4️⃣ GPT-5-grade Neo-style Synthesis ---
        const synthesizeResponseNeo = (topSnippets, q, sentiment) => {
            if (!topSnippets || topSnippets.length === 0) {
                return decodeTokens([], q, sentiment) || 
                    "🧠 Neo couldn't find high-value data. Try refining your keywords.";
            }

            const queryTokens = [...new Set(q.toLowerCase().match(/\b\w{3,}\b/g) || [])];
            const highlightTokens = (text) => {
                let highlighted = text;
                queryTokens.forEach(token => {
                    const regex = new RegExp(`\\b(${token})\\b`, 'gi');
                    highlighted = highlighted.replace(regex, '**$1**');
                });
                return highlighted;
            };

           const connectors = {
    continuation: [
        "Additionally","Moreover","Also","In addition","What's more","Furthermore","Equally important",
        "Not only that","As well","Plus","Alongside this","Coupled with that","Together with this",
        "On top of that","Along with","Complementing this","In tandem","Adding to this"
    ],
    contrast: [
        "On the other hand","However","Nevertheless","Yet","Despite this","Even so","Conversely",
        "In contrast","Though","Whereas","Alternatively","Nonetheless","Opposingly","Differently",
        "Contrarily","Still","Despite that","Otherwise","In spite of this","Be that as it may"
    ],
    causeEffect: [
        "As a result","Consequently","Therefore","Hence","Thus","Because of this","Accordingly",
        "For this reason","It follows that","This leads to","Which causes","As a consequence",
        "Resulting in","Due to this","Leading to","Subsequently","Owing to this","This brings about"
    ],
    example: [
        "For instance","To illustrate","Namely","Such as","In particular","Consider","Specifically",
        "Take for example","As an illustration","Including","Like","Exemplifying this","Case in point",
        "Demonstrating","As shown by","In other words","As evidence","For example purposes"
    ],
    emphasis: [
        "Importantly","Significantly","Notably","Crucially","Above all","Most importantly","Primarily",
        "Chiefly","Fundamentally","Above everything else","It is worth noting","Key point",
        "Central to this","Of utmost importance","Highlighting this","Most notably","Undoubtedly","Without a doubt"
    ],
    curiosity: [
        "Interestingly","Curiously","Interestingly enough","Surprisingly","Remarkably","Oddly enough",
        "Unusually","What’s fascinating","Astonishingly","You might be surprised","Strangely","Fun fact",
        "Little known","Unexpectedly","Uncommonly","Intriguingly","Fascinatingly","It’s worth noting"
    ],
    casual: [
        "By the way","Also worth noting","Guess what","You might find it interesting","Just so you know",
        "As a side note","On a lighter note","For your information","Friendly reminder","Quick tip","FYI",
        "Heads up","Psst","Not to mention","As an aside","Little tip","Worth mentioning"
    ],
    narrative: [
        "Meanwhile","Subsequently","Later on","Following this","Eventually","At the same time",
        "In the meantime","Shortly thereafter","Moving forward","Looking ahead","Simultaneously",
        "Afterwards","Previously","Earlier on","As events unfolded","Continuing on","As the story goes",
        "From here","Next in sequence","As the narrative progresses","Following these events"
    ],
    reflective: [
        "It appears that","It seems","From this perspective","In retrospect","Analyzing this",
        "Upon reflection","This suggests","Considering this","Judging by","Evaluating this",
        "Looking back","One can infer","It becomes clear","In hindsight"
    ],
    conditional: [
        "If that is the case","Assuming this","Provided that","Given that","In the event that",
        "Should this occur","In such circumstances","Under these conditions","On condition that",
        "If so","In that scenario","Assuming so"
    ],
    temporal: [
        "First of all","Next","Then","After that","Subsequently","Finally","Ultimately","Meanwhile",
        "Simultaneously","At the same time","Prior to this","Beforehand","Eventually","Earlier","Later"
    ]
};


    // --- Function to pick connector ---
// i: snippet index
// category: optional category or "any"
// mode: "random" (default) or "cycle"
const getConnector = (i, category = "any", mode = "random") => {
    let pool = [];
    if (category === "any") {
        // merge all categories
        pool = Object.values(connectors).flat();
    } else if (connectors[category]) {
        pool = connectors[category];
    } else {
        pool = Object.values(connectors).flat(); // fallback
    }

    if (mode === "cycle") {
        return pool[i % pool.length];
    } else {
        // random weighted selection (optional: could add weights)
        return pool[Math.floor(Math.random() * pool.length)];
    }
};

            let fused = topSnippets
                .map((s, i) => {
                    const trimmed = s.trim();
                    if (!trimmed) return '';
                    const processed = highlightTokens(trimmed);
                    if (i === 0) return processed;

                    let firstChar = processed.charAt(0);
                    const rest = processed.slice(1);
                    if (/[A-Za-z]/.test(firstChar)) firstChar = firstChar.toLowerCase();
                    return `${getConnector(i)}, ${firstChar + rest}`;
                })
                .filter(Boolean)
                .join('. ') + '.';

            fused = fused.replace(/\s+/g, ' ').replace(/ \./g, '.').replace(/\.{2,}/g, '.').trim();

            if (fused.length > 600) {
                const sentences = fused.split('. ').slice(0, 3);
                fused = sentences.join('. ') + '.';
            }

            if (sentiment) fused = `${fused} (${sentiment} tone emphasized)`;

            const synthesisSignature = `
🌐 Neo’s synthesis: weaving fragments of the web into a coherent, actionable insight${sentiment ? ` with a touch of ${sentiment} nuance` : ''}. Each piece has been thoughtfully connected to highlight patterns, key points, and context, making the information feel human, intelligent, and meaningful.
            `.trim();

            return `${fused}\n\n${synthesisSignature}`;
        };

        res = synthesizeResponseNeo(topSnippets, q, sentiment);
        return res;

    res += synthesis;
    return res;

  } catch (err) {
    console.error("Neo Brain Error:", err);
    return "🧠 Neo’s neurons tripped on static—something in the signal didn’t compute. Try again with sharper keywords or phrasing.";
 }
}

// Example usage: run in a browser console or Node environment
(async () => {
    console.log("Starting Neo Query...");

    const query = "I love Elon Musk's ideas but I'm worried about SpaceX's launch failures! What are the latest news on Starship?";
    const answer = await humanAnswer(query);

    console.log("\n" + "=".repeat(60));
    console.log(answer);
    console.log("=".repeat(60));
})();

// Disable console tampering
setInterval(() => {
    const devtools = /./;
    devtools.toString = function () {
        throw "Console is disabled!";
    };
    console.log('%c', devtools);
}, 1000);
// Disable right-click & inspect
window.oncontextmenu = () => false;
document.onkeydown = function (e) {
    if (e.key === "F12" || (e.ctrlKey && e.shiftKey && e.key === "I")) {
        return false;
    }
};